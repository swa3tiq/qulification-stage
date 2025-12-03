"use client";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  IconBook,
  IconBriefcase,
  IconPhone,
  IconUser,
} from "@tabler/icons-react";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import Image from "next/image";
import { useState, useTransition } from "react";
import RegisterVisitorAction from "./actions/visitor/register-action";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { ToastNotification } from "../(ui)/toast";
import { AnimatePresence, motion, Variants } from "motion/react";
import { QrCode } from "@ark-ui/react/qr-code";

export const workList = [
  "طالب",
  "موظف حكومي",
  "موظف قطاع خاص",
  "عاطل عن العمل",
];

export const visitorSchema = z.object({
  name: z
    .string()
    .regex(
      /^([\u0600-\u06FF]+\s[\u0600-\u06FF]+\s[\u0600-\u06FF]+)$/,
      "يجب ادخال الاسم الثلاثي حصراً باستخدام الحروف العربية فقط"
    )
    .max(100, "الإسم غير صحيح"),
  phone: z
    .string()
    .regex(/^\d+$/, "رقم الهاتف يجب ان يكون ارقام فقط")
    .min(9, "رقم الهاتف خاطئ")
    .max(14, "رقم الهاتف خاطئ"),
  work: z
    .string()
    .min(4, "يجب ادخال الوظيفة")
    .max(25, "الوظيفة تعبر الحد المطلوب"),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "يجب الموافقة على الشروط والاحكام",
  }),
});

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 25 },
  },
  exit: { opacity: 0, y: 50, scale: 0.95, transition: { duration: 0.2 } },
};
function VisitorQrCode({ id }: { id: string }) {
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

interface VisitorResult {
  id: string;
  name: string;
}
export default function VisitorRegistration() {
  const form = useForm({
    resolver: zodResolver(visitorSchema),
    defaultValues: { name: "", phone: "", work: "", acceptTerms: false },
  });

  const [pending, startTransition] = useTransition();
  const [data, setData] = useState<null | VisitorResult>(null);
  function onSubmit(values: z.infer<typeof visitorSchema>) {
    startTransition(async () => {
      const result = await RegisterVisitorAction(values);
      if (!result.success) {
        toast.custom((id) => (
          <ToastNotification
            key={id}
            title="خطأ"
            description={result.errors ?? "حدث خطأ داخلي"}
            variant="error"
          />
        ));
        return;
      }

      toast.custom((id) => (
        <ToastNotification
          key={id}
          title="تم التسجيل"
          description="تم تسجيلك في الحدث بنجاح."
        />
      ));
      setData({
        id: result.id ?? "1",
        name: values.name,
      });
    });
  }

  return (
    <section>
      <AnimatePresence>
        {data && (
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            key="visitor-qrcode"
            className="text-center"
          >
            <p>تم تسجيلك بنجاح.</p>
            <p className="text-xs mb-10">
              يرجى حفظ الباركود عن طريق التقاط صوره له لغرض دخولك يوم الحدث
              بسلاسة. سيتم الإتصال بك من قبل اللجنة المنظمة في حال حدوث خطأ او
              ادخال معلومات بشكل خاطئ.
            </p>
            <VisitorQrCode id={"testing"} />
            <p className="text-xs">{data.id}</p>
            <p className="text-xs ">{data.name}</p>
          </motion.div>
        )}
        {!data && (
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            key="visitor-card"
          >
            <Card className="max-w-lg p-auto ">
              <CardHeader className="flex items-center justify-center">
                <Image
                  alt="visitor-logo"
                  width={150}
                  height={150}
                  src={"/ninja.png"}
                />
                <CardTitle className="font-bold">التسجيل كضيف</CardTitle>
                <p className="text-xs text-center">
                  يمكنك التسجيل كضيف للاستمتاع بالحدث والمؤتمر، وحضور الجلسات
                  الحوارية والمشاهدة، دون الحاجة للاشتراك في المسابقة. يرجى
                  التأكد من أن تكون المعلومات المقدمة صحيحة ليتم التواصل معك
                  بسهولة.
                </p>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4"
                  >
                    {/* Name */}
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <IconUser size={20} />
                            الإسم الثلاثي
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="علي مهند احمد" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Phone */}
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <IconPhone size={20} />
                            رقم الهاتف
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="07712345678" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Work (Select) */}
                    <FormField
                      control={form.control}
                      name="work"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <IconBriefcase size={20} />
                            الوظيفة
                          </FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="w-full" dir="rtl">
                                <SelectValue placeholder="ماهي وظيفتك حالياً؟" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="w-full" dir="rtl">
                              {workList.map((w) => (
                                <SelectItem key={w} value={w}>
                                  {w}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="acceptTerms"
                      render={({ field }) => (
                        <FormItem>
                          <div className="flex items-start space-x-2">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                className="mt-1"
                              />
                            </FormControl>
                            <FormLabel className="leading-relaxed text-xs sm:text-sm font-mono font-light text-slate-300 uppercase tracking-[0.2em] opacity-80">
                              انا اقر بالموافقة على الشروط والقوانين الخاصة
                              بالزائرين واقر بقرائتها والالتزام بها واتعهد بعدم
                              مخالفتها تحت اي ظرفٍ كان. واقر ايضاً قرائتي لشروط
                              الخصوصية.
                            </FormLabel>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {/* Submit */}
                    <Button type="submit" className="w-full cursor-pointer">
                      {pending ? <Spinner /> : "التسجيل"}
                    </Button>

                    <Link
                      href={"/visitor/terms"}
                      className="flex items-center justify-center w-full gap-2 text-pretty text-primary text-sm hover:opacity-45"
                    >
                      <IconBook size={20} />
                      <p>الشروط والاحكام والخصوصية</p>
                    </Link>
                    <p className="text-xs text-center">
                      الحدث الوطني للأمن السيبراني 2025 ©
                    </p>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
