"use server";
import z from "zod";
import {
  createAdminSupabaseClient,
  createServerSupabaseClient,
} from "@/lib/supabase/server";
import { auth } from "@clerk/nextjs/server";

const InvitationScheme = z.object({
  invitationCode: z
    .string()
    .min(10, "يرجى ادخال كود دعوة صالح")
    .max(100, "كود الدعوة غير صحيح"),
});

export default async function JoinTeamAction(
  values: z.infer<typeof InvitationScheme>
) {
  const result = InvitationScheme.safeParse(values);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.message,
      code: 1,
    };
  }

  const { userId } = await auth();

  if (!userId) {
    return {
      success: false,
      errors: "المستخدم غير مسجل دخول.",
      code: 2,
    };
  }
  const supabase = await createAdminSupabaseClient();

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

  const { data: InvitationCode } = await supabase
    .from("teams_invitation")
    .select("*")
    .eq("invitation_code", result.data.invitationCode)
    .single();

  if (!InvitationCode) {
    return {
      success: false,
      errors: "كود الدعوة خاطئ.",
      code: 4,
    };
  }

  const { count } = await supabase.from("team_members").select("*");

  if (!count || count <= 0) {
    return {
      success: false,
      errors: "لديك فريق اخر حاول حذفه لإنشاء جديد.",
      code: 5,
    };
  }

  if (count >= 4) {
    return {
      success: false,
      errors: "وصل الفريق الى اقصى عدد من الاعضاء.",
      code: 6,
    };
  }

  const { error } = await supabase.from("team_members").insert({
    user_id: userId,
    role: "member",
    team: InvitationCode.team,
  });

  if (error) {
    if (error.code == "23505") {
      return {
        success: false,
        errors: "لديك فريق اخر حاول حذفه لإنشاء جديد.",
        code: 7,
      };
    }

    return {
      success: false,
      errors: "حدث خطأ داخلي غير معروف.",
      code: 7,
    };
  }
  return {
    success: true,
    errors: null,
    code: 0,
  };
}
