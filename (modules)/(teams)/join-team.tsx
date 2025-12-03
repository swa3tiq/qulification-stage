"use client";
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
  IconMailOpened,
  IconNavigationPlus,
  IconSwords,
} from "@tabler/icons-react";

import Image from "next/image";
import { Spinner } from "@/components/ui/spinner";
import { AnimatePresence, motion, Variants } from "motion/react";
import { useTransition } from "react";
import { toast } from "sonner";
import { ToastNotification } from "../(ui)/toast";
import { useRouter } from "next/navigation";
import JoinTeamAction from "./actions/join-team";

export const InvitationScheme = z.object({
  invitationCode: z
    .string()
    .min(10, "يرجى ادخال كود دعوة صالح")
    .max(100, "كود الدعوة غير صحيح"),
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

export default function TeamJoin() {
  const form = useForm({
    resolver: zodResolver(InvitationScheme),
    defaultValues: {
      invitationCode: "",
    },
  });

  const [pending, startTransition] = useTransition();
  const router = useRouter();
  function onSubmit(values: z.infer<typeof InvitationScheme>) {
    startTransition(async () => {
      const result = await JoinTeamAction(values);

      if (!result.success) {
        form.setError("invitationCode", {
          message: result.errors ?? "حدث خطأ غير معروف",
        });

        toast.custom((id) => (
          <ToastNotification
            key={id}
            title="حدث خطأ"
            description={result.errors ?? "حدث خطأ غير معروف"}
            variant="error"
          />
        ));
        return;
      }
      toast.custom((id) => (
        <ToastNotification
          key={id}
          title="تم بنجاح "
          description={`تم الإنضمام الى الفريق`}
          variant="success"
        />
      ));
      router.push("/ctf/core");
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
          key="player-card"
        >
          <Card className="max-w-lg min-h-[560px] p-auto ">
            <CardHeader className="flex items-center justify-center">
              <IconNavigationPlus size={40} />
              <CardTitle className="font-bold">الإنضمام لفريق</CardTitle>
              <p className="text-xs text-center">
                يمكنك الإنضمام الى فريق موجود عن طريق كود الدعوة الذي سوف تحصل
                عليه من الكابتن.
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
                    name="invitationCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <IconMailOpened size={20} />
                          كود الدعوة
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="394234-3sdfsdf-2342sdfsdf-324"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Submit */}
                  <Button type="submit" className="w-full cursor-pointer">
                    {pending ? <Spinner /> : "إنشاء فريق"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
