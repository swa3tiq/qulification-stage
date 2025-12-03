"use server";
import z from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { auth } from "@clerk/nextjs/server";

const TeamSchema = z.object({
  name: z
    .string()
    .regex(
      /^[A-Za-z0-9\u0600-\u06FF ]+$/,
      "يجب إدخال إسم الفريق ويمكن استخدام الحروف العربية أو الإنجليزية أو الأرقام"
    )
    .max(100, "الإسم طويل جداً"),
  descption: z.string().max(250, "اقصى حد لوصف الفريق هو 250 حرف").optional(),
});

export default async function CreateTeamAction(
  values: z.infer<typeof TeamSchema>,
  avatar: string
) {
  const result = TeamSchema.safeParse(values);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.message,
      code: 1,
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

  const { userId } = await auth();

  if (!userId) {
    return {
      success: false,
      errors: "المستخدم غير مسجل دخول.",
      code: 3,
    };
  }
  const supabase = await createServerSupabaseClient();

  const { data: exsistTeam } = await supabase
    .from("team_members")
    .select("*")

    .eq("user_id", userId)
    .single();

  console.log(exsistTeam);
  if (exsistTeam) {
    return {
      success: false,
      errors: "انت عضو في احد الفرق بالفعل.",
      code: 3,
    };
  }
  const { error } = await supabase.from("teams").insert({
    captin: userId,
    name: result.data.name,
    description: result.data.descption ?? "",
    avatar: avatar,
  });

  if (error) {
    if (error.code == "23505") {
      return {
        success: false,
        errors: "لديك فريق اخر حاول حذفه لإنشاء جديد.",
        code: 3,
      };
    }

    console.log(error);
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
