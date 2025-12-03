"use server";

import z from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const workList = ["طالب", "موظف حكومي", "موظف قطاع خاص", "عاطل عن العمل"];

const PlayerSchema = z.object({
  name: z
    .string()
    .regex(
      /^([\u0600-\u06FF]+\s[\u0600-\u06FF]+\s[\u0600-\u06FF]+)$/,
      "يجب ادخال الاسم الثلاثي حصراً باستخدام الحروف العربية فقط"
    )
    .max(100, "الإسم طويل جداً"),
  username: z
    .string()
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "اسم المستخدم يجب أن يحتوي فقط على أحرف إنجليزية، أرقام، _ أو -"
    )
    .min(4, "يجب ان يكون اكثر من 4 أحرف")
    .max(50, "يجب ان لا يتجاوز 50 حرف"),
  mobile: z.string().regex(/^\d+$/, "رقم الهاتف يجب ان يكون ارقام فقط"),
  work: z.string().min(4, "يجب ادخال الوظيفة"),
});

export default async function RegisterPlayerAction(
  values: z.infer<typeof PlayerSchema>,
  avatar: string
) {
  const result = PlayerSchema.safeParse(values);
  if (!result.success) {
    return {
      success: false,
      errors: result.error.message,
      code: 1,
    };
  }
  if (!workList.includes(values.work)) {
    return {
      success: false,
      errors: "العمل الذي ادخلته غير معروف.",
      code: 2,
    };
  }

  if (
    avatar &&
    !avatar.includes(
      process.env.NEXT_PUBLIC_SUPABASE_URL ??
        "https://devmwrqxpywreoythkbh.supabase.co"
    )
  ) {
    return {
      success: false,
      errors: "رابط الصورة غير صالح للإستخدام.",
      code: 56,
    };
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("users").insert({
    name: result.data.name,
    mobile: result.data.mobile,
    username: result.data.username,
    work: result.data.work,
    avatar: avatar,
  });

  if (error) {
    console.log(error);
    if (error.code == "23505") {
      return {
        success: false,
        errors: "إسم المستخدم مأخوذ.",
        code: 3,
      };
    }
    return {
      success: false,
      errors: "حدث خطأ داخلي غير معروف.",
      code: 4,
    };
  }
  return {
    success: true,
    errors: null,
    code: 0,
  };
}
