import TeamJoin from "@/(modules)/(teams)/join-team";
import TeamCreation from "@/(modules)/(teams)/team-creation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { auth } from "@clerk/nextjs/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "دخول فريق - NCSE",
  description: "الصفحة المخصصة لدخول الفريق في الحدث",
};

export default async function JoinTeamPage() {
  const { userId } = await auth();
  if (!userId) {
    redirect("ctf/auth");
  }
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("team_members")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (data) {
    redirect("/ctf/core/");
  }

  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="flex flex-col md:flex-row gap-4">
        <TeamCreation />
        <h1 className="self-center font-bold text-2xl">أو</h1>
        <TeamJoin />
      </div>
    </div>
  );
}
