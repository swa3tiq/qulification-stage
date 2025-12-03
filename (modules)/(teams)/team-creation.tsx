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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  IconAt,
  IconBook,
  IconBook2,
  IconBriefcase,
  IconMailPlus,
  IconPhone,
  IconSwords,
  IconUser,
} from "@tabler/icons-react";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import Image from "next/image";
import { Spinner } from "@/components/ui/spinner";
import { AnimatePresence, motion, Variants } from "motion/react";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { ToastNotification } from "../(ui)/toast";
import { useRouter } from "next/navigation";
import { TeamAvatarUpload } from "./avatar-upload";
import { Textarea } from "@/components/ui/textarea";
import CreateTeamAction from "./actions/create-team";

export const TeamSchema = z.object({
  name: z
    .string()
    .regex(
      /^[A-Za-z0-9\u0600-\u06FF ]+$/,
      "يجب إدخال إسم الفريق ويمكن استخدام الحروف العربية أو الإنجليزية أو الأرقام"
    )
    .max(100, "الإسم طويل جداً"),
  descption: z.string().max(250, "اقصى حد لوصف الفريق هو 250 حرف").optional(),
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

export default function TeamCreation() {
  const form = useForm({
    resolver: zodResolver(TeamSchema),
    defaultValues: {
      name: "",
      descption: "",
    },
  });

  const [pending, startTransition] = useTransition();
  const [avatar, setAvatar] = useState("");
  const router = useRouter();
  function onSubmit(values: z.infer<typeof TeamSchema>) {
    startTransition(async () => {
      const result = await CreateTeamAction(values, avatar);
      if (!result.success) {
        toast.custom((id) => (
          <ToastNotification
            key={id}
            title="حدث خطأ"
            description={result.errors ?? "حدث خطأ غير متوقع"}
            variant="error"
          />
        ));
        return;
      }

      toast.custom((id) => (
        <ToastNotification
          key={id}
          title="تم بنجاح إنشاء الفريق"
          description={"تم إنشاء الفريق بنجاح"}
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
          <Card className="min-w-md max-w-md p-auto min-h-[560px]">
            <CardHeader className="flex items-center justify-center">
              <IconMailPlus size={40} />
              <CardTitle className="font-bold">فريق جديد</CardTitle>
              <p className="text-xs text-center">
                سجل فريقاً جديداً وأصبح الكابتن الخاص به وادعوا اصدقاءك
                للإنضمام.
              </p>
            </CardHeader>
            <CardContent>
              <TeamAvatarUpload
                initialUrl={null}
                // You can create a second server action to update the DB record
                // or handle it entirely within the component if preferred
                onUploadChange={setAvatar}
              />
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
                          <IconSwords size={20} />
                          إسم الفريق
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="NCSE Group" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="descption"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <IconBook2 size={20} />
                          وصف الفريق
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="We look forward to reach first place"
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
