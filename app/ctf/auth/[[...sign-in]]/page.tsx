import { Metadata } from "next";
import AuthenticationCore from "@/(modules)/(auth)/auth-core";

export const metadata: Metadata = {
  title: "تسجيل دخول - NCSE",
  description: "الصفحة المخصصة لتسجيل الدخول في الحدث",
};

export default function SignInPage() {
  return (
    <div className="w-full h-screen">
      <AuthenticationCore />
    </div>
  );
}
