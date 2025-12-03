import { Metadata } from "next";
import Image from "next/image";

// app/terms/page.tsx
export const metadata: Metadata = {
  title: "الشروط والاحكام للضيوف - NCSE",
  description: "الصفحة المخصصة لتسجيل الزاور في الحدث",
};

export default function VisitorTermsPage() {
  return (
    <div className="min-h-screen p-6 flex items-center justify-center flex-col gap-2">
      <div
        className="bg-neutral-800 w-full max-w-3xl p-8 rounded-xl shadow-lg"
        dir="rtl"
      >
        <h1 className="text-2xl font-bold text-center mb-2">
          الشروط والأحكام للضيوف
        </h1>

        <p className="text-center  mb-6">
          يرجى قراءة الشروط التالية بعناية قبل إتمام التسجيل.
        </p>

        <ol className="space-y-4">
          {terms.map((t, i) => (
            <li
              key={i}
              className="relative border-b pb-4 pr-12 leading-relaxed "
            >
              {t}
              <span className="absolute left-0 top-1/2 -translate-y-1/2 bg-neutral-950 text-white w-8 h-8 rounded-full grid place-items-center text-sm shadow">
                {i + 1}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <div className="flex gap-2 items-center justify-center">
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
    </div>
  );
}

const terms = [
  "يجب إدخال معلوماتك الشخصية الحقيقية بدقة، ولا يحق لأي شخص التسجيل نيابةً عن غيره.",
  "لا يُسمح باصطحاب أي ضيوف غير مسجلين من خلال هذا النموذج.",
  "يُمنع القيام بأي محاولات لفحص أو تحليل أو استكشاف المنصة أو خدماتها.",
  "يُحظر إرسال الطلبات المتكررة أو الآلية بقصد تعطيل المنصة أو التأثير على أدائها.",
  "يتم استخدام البيانات لأغراض تنظيمية وأمنية فقط وفق سياسة الخصوصية.",
  "يحق للمنظمين إلغاء أي تسجيل يحتوي على معلومات غير صحيحة.",
  "يلتزم الضيف بالتقيد بتعليمات المنظمين داخل موقع الفعالية.",
  "يُمنع إدخال أي أدوات قد تشكل خطرًا أمنيًا أو تُستخدم لأغراض غير مشروعة.",
  "يجوز التحقق من الهوية عند الدخول وطلب مستندات إضافية.",
  "يحق للمنظمين تعديل الشروط والأحكام في أي وقت دون إشعار مسبق.",
];
