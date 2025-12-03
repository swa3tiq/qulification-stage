import ProfileCreation from "@/(modules)/(auth)/profile-creation-core";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "إنشاء حساب - NCSE",
  description: "الصفحة المخصصة لإنشاء حساب في الحدث",
};

export default async function ProfileCreationPage() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from("users").select("*").single();

  if (data) {
    redirect("/ctf/core/");
  }
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <ProfileCreation />
    </div>
  );
}
