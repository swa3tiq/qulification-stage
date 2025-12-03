import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "الشروط والاحكام للمتسابقين - NCSE",
  description: "الصفحة المخصصة لتسجيل الزاور في الحدث",
};

export default function CTFTermsPage() {
  return (
    <div className="min-h-screen p-6 flex flex-col items-center justify-center gap-2">
      <div
        className="bg-neutral-800 w-full max-w-3xl p-8 rounded-xl shadow-lg"
        dir="rtl"
      >
        <h1 className="text-2xl font-bold text-center mb-2">
          الشروط والأحكام للمتسابقين
        </h1>

        <p className="text-center  mb-6">
          يرجى قراءة الشروط التالية بعناية قبل إتمام التسجيل.
        </p>

        <ol className="space-y-4">
          {contestantTerms.map((t, i) => (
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

export const contestantTerms: string[] = [
  "يُمنع منعًا باتًا التسجيل نيابةً عن الغير أو استخدام بيانات شخصية لا تعود لصاحبها الشرعي.",
  "يُحظر الغش بجميع أشكاله، بما في ذلك استخدام أدوات أو برامج تمنح أفضلية غير عادلة، ويؤدي ذلك إلى إقصاء الفريق كاملًا دون إنذار.",
  "يُمنع التعاون أو تبادل الحلول أو التلميحات مع فرق أخرى أثناء المسابقة، ويُعد ذلك مخالفة صريحة لقواعد المنافسة.",
  "يُحظر تسريب التحديات أو نشر أي جزء منها، بما في ذلك كتابة الـWrite-ups، قبل انتهاء الفعالية وإعلان النتائج رسميًا.",
  "يُمنع تنفيذ أي عمليات فحص، أو اختبار اختراق، أو استغلال غير مصرح به للمنصة أو خوادم التحديات.",
  "يلتزم كل فريق بالعمل ضمن الحدود الآمنة المحددة في نطاق المسابقة، ويُعد تجاوز النطاق مخالفة تستوجب الاستبعاد.",
  "يُمنع استخدام أي أدوات تخريبية أو هجمات تؤثر على استقرار المنصة، مثل الـDoS أو تشويش الخدمات أو تدمير البيئة.",
  "يجب احترام وقت المسابقة وعدم محاولة تعطيل التحديات أو تعديلها أو التأثير على التجربة العامة للمتسابقين الآخرين.",
  "يحق للجنة المنظمة اتخاذ ما تراه مناسبًا من إجراءات عند حدوث أي مخالفة، بما في ذلك الإقصاء أو حجب الجوائز.",
  "يعتبر اشتراكك في المسابقة موافقة كاملة على هذه الشروط والتزامًا بتطبيقها.",
];
