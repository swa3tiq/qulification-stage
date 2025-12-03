import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  createAdminSupabaseClient,
  createServerSupabaseClient,
} from "@/lib/supabase/server";
import { QrCode } from "@ark-ui/react/qr-code";
import { auth } from "@clerk/nextjs/server";
import Image from "next/image";
import { redirect } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { ar } from "date-fns/locale";
import { Metadata } from "next";
import CountDown from "@/(modules)/(ui)/count-down";

export const metadata: Metadata = {
  title: "المسابقة - NCSE",
  description: "الصفحة المخصصة للمسابقة في الحدث",
};

function TeamQrCode({ id }: { id: string }) {
  return (
    <QrCode.Root
      value={"testing"}
      encoding={{ ecc: "H" }}
      className="flex items-center justify-center"
    >
      <QrCode.Frame className="relative w-80 h-80 rounded-lg p-3 bg-neutral-900">
        <QrCode.Pattern className="fill-gray-900 dark:fill-white" />
      </QrCode.Frame>
      <QrCode.Overlay className="absolute inset-0 flex items-center justify-center">
        <div className="w-15 h-15 bg-emerald-600 rounded-full border-2 border-white flex items-center justify-center">
          <Image src={"/logo.png"} width={30} height={30} alt={id} />
        </div>
      </QrCode.Overlay>
    </QrCode.Root>
  );
}

export default async function Page() {
  const supabase = await createServerSupabaseClient();
  const supabaseAdmin = await createAdminSupabaseClient();
  const { data, error } = await supabase.from("users").select("*").single();
  const { userId } = await auth();

  if (!userId) {
    redirect("/ctf/auth");
  }
  if (!data || error) {
    redirect("/ctf/core/profile-creation");
  }

  if (data) {
    if (!data.challenge) {
      redirect("/ctf/core/challenge");
    }
  }
  const { data: teamData, error: teamError } = await supabase
    .from("team_members")
    .select("*,teams(captin,name,avatar,id)")
    .eq("user_id", userId)
    .single();

  if (!teamData || teamError) {
    redirect("/ctf/core/join-team");
  }

  const { data: invitationData } = await supabase
    .from("teams_invitation")
    .select("*")
    .eq("captin", userId)
    .single();

  const { data: membersData } = await supabaseAdmin
    .from("team_members")
    .select("*,users(name,username,avatar)")
    .eq("team", teamData.teams.id);

  console.log(membersData);

  return (
    <div className="flex flex-col w-full h-screen items-center p-8">
      <div className="*:data-[slot=avatar]:ring-background flex -space-x-13 *:data-[slot=avatar]:ring-2">
        <Avatar className="w-[180px] h-[180px]">
          <AvatarImage
            src={teamData.teams.avatar ?? ""}
            alt={teamData.teams.name}
          />
          <AvatarFallback>{teamData.teams.name.substring(2, 0)}</AvatarFallback>
        </Avatar>
        <Avatar className="w-[180px] h-[180px]">
          <AvatarImage src={data.avatar ?? ""} alt={data.name} />
          <AvatarFallback>{data.name.substring(0, 2)}</AvatarFallback>
        </Avatar>
      </div>
      <span className="mt-2">
        مرحباً <span className="font-bold">{data.name}.</span>
      </span>
      <p className="mb-8">
        لقد تم تسجيلك بنجاح في المسابقة ضمن فريق {teamData.teams.name}
      </p>

      {invitationData && (
        <div className="flex flex-col gap-2 mb-8">
          <p>أنت كابتن الفريق ويمكنك دعوة اصدقاءك عن طريق الكود</p>
          <span className="flex bg-neutral-900 p-4 items-center text-center justify-center rounded-2xl">
            {invitationData.invitation_code}
          </span>
          <TeamQrCode id={invitationData.invitation_code} />
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-8">
        {membersData &&
          membersData.map((member, id) => (
            <div
              key={member.id}
              className="flex flex-col w-full h-full items-center justify-center bg-neutral-900 p-8 rounded-2xl"
            >
              <Avatar className="w-[50px] h-[50px]">
                <AvatarImage
                  src={member.users.avatar ?? ""}
                  alt={member.users.name}
                />
                <AvatarFallback>
                  {member.users.name.substring(2, 0)}
                </AvatarFallback>
              </Avatar>
              <p>{member.users.username}@</p>
              <p>{member.users.name}</p>
              <p>
                منضم منذ{" "}
                {formatDistanceToNow(member.created_at, {
                  addSuffix: true,
                  locale: ar,
                })}
              </p>
            </div>
          ))}
      </div>

      <CountDown targetDate="2025-12-10T08:00:00" />
      <div className="flex gap-2">
        <Image
          src="/ministry-of-communication.png"
          alt="moc-logo"
          width={60}
          height={50}
        />
        <Image src="/ncc.png" alt="ncc-logo" width={50} height={50} />
      </div>
      <span
        className="text-center text-sm font-mono font-light"
        data-delay="4000"
      >
        2025 © الحدث الوطني للأمن السيبراني
      </span>
    </div>
  );
}
