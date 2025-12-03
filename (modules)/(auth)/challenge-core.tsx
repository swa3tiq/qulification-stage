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
import { IconLockBolt, IconMapRoute } from "@tabler/icons-react";
import Image from "next/image";
import { Spinner } from "@/components/ui/spinner";
import { AnimatePresence, motion, Variants } from "motion/react";
import { useTransition } from "react";
import ChallengeBypass from "./actions/ctf/challenge-bypass";
import { ToastNotification } from "../(ui)/toast";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const challengeSchema = z.object({
  question1: z.string().min(2, "يرجى الإجابة"),
  question2: z.string().min(2, "يرجى الإجابة"),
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

export default function ChallengeForm() {
  const form = useForm({
    resolver: zodResolver(challengeSchema),
    defaultValues: { question1: "", question2: "" },
  });

  const [pending, startTransition] = useTransition();
  const router = useRouter();
  function onSubmit(values: z.infer<typeof challengeSchema>) {
    startTransition(async () => {
      if (values.question1 != "80,443") {
        form.setError("question1", {
          message: "الإجابة خاطئة حاول مجدداً",
        });
        return;
      }
      if (values.question2 != "Password123") {
        form.setError("question2", {
          message: "الإجابة خاطئة حاول مجدداً",
        });
        return;
      }

      const result = await ChallengeBypass();
      if (!result.success) {
        toast.custom(() => (
          <ToastNotification
            title="حدث خطأ"
            description={result.message}
            variant="error"
          />
        ));
        return;
      }
      toast.custom(() => (
        <ToastNotification
          title="تم بنجاح"
          description={result.message}
          variant="success"
        />
      ));
      router.push("/ctf/core/join-team");
    });
  }

  return (
    <section>
      <AnimatePresence>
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
              <CardTitle className="font-bold">هل تضن أنك مؤهل؟</CardTitle>
              <p className="text-xs text-center">
                إليك هذه التحديات البسيطة التي سوف تمكننا من التأكد بأنك مؤهل
                لخوض المسابقة والتصفيات.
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
                    name="question1"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <IconMapRoute size={20} />
                          التحدي الأول
                        </FormLabel>
                        <div className="flex flex-col gap-2 text-sm bg-neutral-950 p-8 rounded-2xl">
                          <p>
                            هل تستطيع معرفة البورتات المفتوحة على هذا الموقع؟
                          </p>
                          <span className="p-2 bg-neutral-900 rounded-2xl">
                            <span className="text-emerald-700">https://</span>
                            cyberr.iq
                          </span>
                          <p>(ضع فارزة بين البورتات مثلاً 9090,8080,1010)</p>
                        </div>
                        <FormControl>
                          <Input placeholder="الإجابة" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Phone */}
                  <FormField
                    control={form.control}
                    name="question2"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <IconLockBolt size={20} />
                          التحدي الثاني
                        </FormLabel>
                        <div className="flex flex-col gap-2 text-sm bg-neutral-950 p-8 rounded-2xl">
                          <p>هل تستطيع فك تشفير هذا الهاش؟</p>
                          <span className="p-2 bg-neutral-900 rounded-2xl">
                            42f749ade7f9e195bf475f37a44cafcb
                          </span>
                        </div>
                        <FormControl>
                          <Input placeholder="الإجابة" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <p className="text-xs">
                    تلميح: The developer forget to set server validation on
                    answers verification so he is deeply regret that because
                    smarts can bypass easily without thinking
                  </p>
                  {/* Submit */}
                  <Button type="submit" className="w-full cursor-pointer">
                    {pending ? <Spinner /> : "المتابعة"}
                  </Button>
                  <p className="text-xs text-center">
                    الحدث الوطني للأمن السيبراني 2025 ©
                  </p>
                </form>
              </Form>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
