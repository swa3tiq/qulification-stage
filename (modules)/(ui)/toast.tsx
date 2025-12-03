import {
  IconActivity,
  IconAlertSquareRoundedFilled,
  IconBugFilled,
} from "@tabler/icons-react";
import clsx from "clsx";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

interface CustomToastProps {
  title: string;
  description?: string;
  variant?: "success" | "error" | "warning" | "action";
  actionComponent?: React.ReactNode;
}

export function ToastNotification({
  title,
  description,
  variant = "success",
  actionComponent,
}: CustomToastProps) {
  const colors = {
    success: {
      bg: "from-background to-emerald-900",
      border: "border-emerald-500",
      icon: <IconActivity className="w-5 h-5 text-emerald-300" />,
    },
    error: {
      bg: "from-background to-rose-900",
      border: "border-rose-500",
      icon: <IconBugFilled className="w-5 h-5 text-rose-300" />,
    },
    warning: {
      bg: "from-background to-amber-900",
      border: "border-amber-500",
      icon: <IconAlertSquareRoundedFilled className="w-5 h-5 text-amber-300" />,
    },
    action: {
      bg: "from-background to-sky-900",
      border: "border-sky-500",
      icon: <ArrowRight className="w-5 h-5 text-sky-300" />,
    },
  }[variant];

  return (
    <motion.div
      initial={{ opacity: 0, x: -70 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={clsx(
        "flex items-center justify-between w-full max-w-sm text-white rounded-xl shadow-lg p-4 gap-4 border",
        `bg-linear-to-r ${colors.bg} ${colors.border}`
      )}
    >
      {/* أيقونة جهة اليسار */}
      <Image
        src="/logo.png" // غيّر المسار حسب ملفك
        alt="icon"
        width={40}
        height={40}
        className="shrink-0"
      />

      {/* العنوان والوصف */}
      <div className="flex flex-col flex-1">
        <p className="text-sm font-bold truncate">{title}</p>
        <p className="text-xs text-gray-300 truncate">{description}</p>
      </div>

      {/* زر أو سهم */}
      <div className="p-2 rounded-lg transition">
        <div
          className={`flex items-center justify-center ${colors.bg} ${colors.border} rounded-full p-2`}
        >
          {actionComponent || colors.icon}
        </div>
      </div>
    </motion.div>
  );
}
