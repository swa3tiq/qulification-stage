import ChallengeForm from "@/(modules)/(auth)/challenge-core";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "التحدي - NCSE",
  description: "الصفحة المخصصة لتسجيل الدخول في الحدث",
};

export default async function ChallengePage() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from("users").select("*").single();

  if (!data) {
    redirect("/ctf/core/profile-creation");
  }

  if (data.challenge) {
    redirect("/ctf/core/join-team");
  }
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <ChallengeForm />
    </div>
  );
}
