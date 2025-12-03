"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { auth } from "@clerk/nextjs/server";

export default async function ChallengeBypass() {
  const supabase = await createServerSupabaseClient();
  const { userId } = await auth();
  if (!userId) {
    return {
      success: false,
      message: "انت غير مسجل دخول على مايبدو حاول تحديث الصفحة",
    };
  }
  const { error } = await supabase
    .from("users")
    .update({
      challenge: true,
    })
    .eq("user_id", userId);

  if (error) {
    return {
      success: false,
      message: "حدث خطأ داخلي اثناء محاولة تجاوز التحدي",
    };
  }

  return {
    success: true,
    message: "تم تجاوز التحدي بنجاح",
  };
}
