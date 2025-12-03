import VisitorRegistration from "@/(modules)/(auth)/visitor-core";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "تسجيل كزائر - NCSE",
  description: "الصفحة المخصصة لتسجيل الزاور في الحدث",
};

export default function VisitorPage() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <VisitorRegistration />
    </div>
  );
}
