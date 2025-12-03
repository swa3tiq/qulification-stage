import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
export default async function CoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAuthenticated } = await auth();
  if (!isAuthenticated) {
    redirect("/ctf/auth");
  }

  return <main className="w-full h-screen">{children}</main>;
}
