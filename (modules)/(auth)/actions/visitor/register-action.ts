"use server";

import z from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { v4 as uuidv4 } from "uuid";

const workList = ["طالب", "موظف حكومي", "موظف قطاع خاص", "عاطل عن العمل"];

const visitorSchema = z.object({
  name: z
    .string()
    .regex(
      /^([\u0600-\u06FF]+\s[\u0600-\u06FF]+\s[\u0600-\u06FF]+)$/,
      "يجب ادخال الاسم الثلاثي حصراً باستخدام الحروف العربية فقط"
    )
    .max(100, "الإسم غير صحيح"),
  phone: z
    .string()
    .regex(/^\d+$/, "رقم الهاتف يجب ان يكون ارقام فقط")
    .min(9, "رقم الهاتف خاطئ")
    .max(14, "رقم الهاتف خاطئ"),
  work: z
    .string()
    .min(4, "يجب ادخال الوظيفة")
    .max(25, "الوظيفة تعبر الحد المطلوب"),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "يجب الموافقة على الشروط والاحكام",
  }),
});

export default async function RegisterVisitorAction(
  values: z.infer<typeof visitorSchema>
) {
  const result = visitorSchema.safeParse(values);
  if (!result.success) {
    return {
      success: false,
      errors: result.error.message,
      id: null,
    };
  }
  if (!workList.includes(values.work)) {
    return {
      success: false,
      errors: "العمل الذي ادخلته غير معروف.",
      id: null,
    };
  }

  const supabase = await createServerSupabaseClient();
  const id = uuidv4();

  const { error } = await supabase.from("visitors").insert({
    name: result.data.name,
    phone: result.data.phone,
    working: result.data.work,
    qrcode: id,
  });

  if (error) {
    return {
      success: false,
      errors: "حدث خطأ داخلي اثناء التسجيل, يرجى المحاولة لاحقاً",
      id: null,
    };
  }

  return {
    success: true,
    errors: null,
    id: id,
  };
}
