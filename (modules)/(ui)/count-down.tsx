"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function CountDown({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState("");

  const formatNumber = (num: number) => num.toLocaleString("ar-EG");

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const target = new Date(targetDate).getTime();
    const diff = target - now;

    if (diff <= 0) {
      setTimeLeft("انتهى الوقت");
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    setTimeLeft(
      `${formatNumber(days)} يوم - ${formatNumber(hours)} ساعة - ${formatNumber(
        minutes
      )} دقيقة - ${formatNumber(seconds)} ثانية`
    );
  };

  useEffect(() => {
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="text-xl font-bold text-center text-white bg-black/40 py-3 rounded-xl border p-8 flex flex-col items-center justify-center">
      <Image src={"/logo.png"} alt="logo" width={100} height={100} />
      تبقى {timeLeft}
    </div>
  );
}
