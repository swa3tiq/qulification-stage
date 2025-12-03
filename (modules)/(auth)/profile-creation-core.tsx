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
  IconBriefcase,
  IconPhone,
  IconUser,
} from "@tabler/icons-react";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import Image from "next/image";
import { Spinner } from "@/components/ui/spinner";
import { AnimatePresence, motion, Variants } from "motion/react";
import { useState, useTransition } from "react";
import RegisterPlayerAction from "./actions/ctf/register-profile";
import { toast } from "sonner";
import { ToastNotification } from "../(ui)/toast";
import { useRouter } from "next/navigation";
import { AvatarUpload } from "./avatar-upload";
export const workList = [
  "طالب",
  "موظف حكومي",
  "موظف قطاع خاص",
  "عاطل عن العمل",
];

export const PlayerSchema = z.object({
  name: z
    .string()
    .regex(
      /^([\u0600-\u06FF]+\s[\u0600-\u06FF]+\s[\u0600-\u06FF]+)$/,
      "يجب ادخال الاسم الثلاثي حصراً باستخدام الحروف العربية فقط"
    )
    .max(100, "الإسم طويل جداً"),
  username: z
    .string()
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "اسم المستخدم يجب أن يحتوي فقط على أحرف إنجليزية، أرقام، _ أو -"
    )
    .min(4, "يجب ان يكون اكثر من 4 أحرف")
    .max(50, "يجب ان لا يتجاوز 50 حرف")
    .nonempty("يجب إدخال إسم المستخدم"),
  mobile: z.string().regex(/^\d+$/, "رقم الهاتف يجب ان يكون ارقام فقط"),
  work: z.string().min(4, "يجب ادخال الوظيفة"),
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

export default function ProfileCreation() {
  const form = useForm({
    resolver: zodResolver(PlayerSchema),
    defaultValues: {
      name: "",
      mobile: "",
      username: "",
      work: "",
      acceptTerms: false,
    },
  });

  const [pending, startTransition] = useTransition();
  const [avatar, setAvatar] = useState("");
  const router = useRouter();
  function onSubmit(values: z.infer<typeof PlayerSchema>) {
    startTransition(async () => {
      console.log(avatar);
      const result = await RegisterPlayerAction(values, avatar);
      if (!result.success) {
        if (result.code == 3) {
          form.setError("username", {
            message: "إسم المستخدم مأخوذ يرجى تغييره",
          });
        }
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
          description="تم تسجيلك حسابك بنجاح."
        />
      ));
      router.push("/ctf/core/challenge");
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
          <Card className="max-w-lg p-auto ">
            <CardHeader className="flex items-center justify-center">
              <Image
                alt="player-logo"
                width={150}
                height={150}
                src={"/ctf.png"}
              />
              <CardTitle className="font-bold">التسجيل كمتسابق</CardTitle>
              <p className="text-xs text-center">
                يرجى ملئ المعلومات بدقة لغرض تسجيلك في منصة المسابقة.
              </p>
            </CardHeader>
            <CardContent>
              <AvatarUpload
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
                  <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <IconAt size={20} />
                          إسم المستخدم (باللغة الانكليزية)
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="alimuhannad" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Phone */}
                  <FormField
                    control={form.control}
                    name="mobile"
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
                            بالمتسابقين واقر بقرائتها والالتزام بها واتعهد بعدم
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
                    href={"/ctf/terms"}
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
      </AnimatePresence>
    </section>
  );
}
