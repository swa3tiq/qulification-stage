"use client";
import Component from "@/components/highlight-card";
import { IconSwords, IconUser } from "@tabler/icons-react";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import Link from "next/link";
const DigitalSerenity = () => {
  const [mouseGradientStyle, setMouseGradientStyle] = useState({
    left: "0px",
    top: "0px",
    opacity: 0,
  });
  const [ripples, setRipples] = useState<
    { id: number; x: number; y: number }[]
  >([]);
  const [scrolled, setScrolled] = useState(false);
  const floatingElementsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const animateWords = () => {
      const wordElements = document.querySelectorAll(".word-animate");
      wordElements.forEach((word) => {
        const delay = parseInt(word.getAttribute("data-delay") ?? "0", 10) || 0;
        setTimeout(() => {
          if (word instanceof HTMLElement)
            word.style.animation = "word-appear 0.8s ease-out forwards";
        }, delay);
      });
    };
    const timeoutId = setTimeout(animateWords, 500);
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouseGradientStyle({
        left: `${e.clientX}px`,
        top: `${e.clientY}px`,
        opacity: 0.7,
      });
    };
    const handleMouseLeave = () => {
      setMouseGradientStyle((prev) => ({ ...prev, opacity: 0 }));
    };
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const newRipple = { id: Date.now(), x: e.clientX, y: e.clientY };
      setRipples((prev) => [...prev, newRipple]);
      setTimeout(
        () => setRipples((prev) => prev.filter((r) => r.id !== newRipple.id)),
        1000
      );
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    const wordElements = document.querySelectorAll(".word-animate");
    const handleMouseEnter = (e: MouseEvent) => {
      if (e.target instanceof HTMLElement) {
        e.target.style.textShadow = "0 0 20px rgba(203, 213, 225, 0.5)";
      }
    };
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.target instanceof HTMLElement) {
        e.target.style.textShadow = "none";
      }
    };
    wordElements.forEach((word) => {
      if (word instanceof HTMLElement)
        word.addEventListener("mouseenter", handleMouseEnter);
      if (word instanceof HTMLElement)
        word.addEventListener("mouseleave", handleMouseLeave);
    });
    return () => {
      wordElements.forEach((word) => {
        if (word) {
          if (word instanceof HTMLElement)
            word.removeEventListener("mouseenter", handleMouseEnter);
          if (word instanceof HTMLElement)
            word.removeEventListener("mouseleave", handleMouseLeave);
        }
      });
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".floating-element-animate");
    floatingElementsRef.current = Array.from(elements) as HTMLElement[];
    const handleScroll = () => {
      if (!scrolled) {
        setScrolled(true);
        floatingElementsRef.current.forEach(
          (el: HTMLElement, index: number) => {
            setTimeout(() => {
              if (el) {
                if (el instanceof HTMLElement) {
                  el.style.animationPlayState = "running";
                  el.style.opacity = "";
                }
              }
            }, parseFloat(el.style.animationDelay ?? "0") * 1000 + index * 100);
          }
        );
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  return (
    <>
      <div>
        {/* Responsive Main Content Padding */}
        <div className="relative z-10 min-h-screen flex flex-col justify-between items-center px-6 py-10 sm:px-8 sm:py-12 md:px-16 md:py-20">
          <div className="text-center">
            <h2
              dir="ltr"
              className="text-xs sm:text-sm font-mono font-light text-slate-300 uppercase tracking-[0.2em] opacity-80"
            >
              <span className="word-animate" data-delay="0">
                National Cyber
              </span>
              <span className="word-animate" data-delay="300">
                Security Event
              </span>
            </h2>
            <div className="mt-4 w-12 sm:w-16 h-px bg-linear-to-r from-transparent via-slate-300 to-transparent opacity-30 mx-auto"></div>
          </div>

          <div className="text-center max-w-5xl mx-auto relative">
            {/* Responsive Main Heading Sizes */}
            <h1 className="font-extralight leading-tight tracking-tight text-slate-50 text-decoration-animate">
              <div className="mb-4 md:mb-6 text-3xl sm:text-3xl md:text-4xl lg:text-5xl">
                <div className="flex justify-center w-full">
                  <Image src="/logo.png" alt="logo" width={320} height={320} />
                </div>
                <span className="word-animate font-bold " data-delay="700">
                  الحدث
                </span>
                <span className="word-animate font-bold" data-delay="850">
                  الوطني
                </span>
                <span className="word-animate font-bold" data-delay="1000">
                  للأمن السيبراني
                </span>
              </div>
              {/* Responsive Secondary Heading Sizes & Added tracking-wide for letter spacing */}
              <div className="text-md sm:text-md md:text-lg lg:text-xl font-thin text-slate-300 leading-relaxed tracking-wide">
                <span className="word-animate" data-delay="1400">
                  يمكنك
                </span>
                <span className="word-animate" data-delay="1550">
                  التسجيل
                </span>
                <span className="word-animate" data-delay="1700">
                  معنا
                </span>
                <span className="word-animate" data-delay="1850">
                  والمشاركة
                </span>
                <span className="word-animate" data-delay="2000">
                  في الحدث
                </span>
                <span className="word-animate" data-delay="2150">
                  إما
                </span>
                <span className="word-animate" data-delay="2300">
                  كضيف
                </span>
                <span className="word-animate" data-delay="2450">
                  أو
                </span>
                <span className="word-animate" data-delay="2600">
                  متسابق.
                </span>
              </div>
            </h1>

            {/* Responsive Detail Line Offsets */}
            <div
              className="absolute -left-6 sm:-left-8 top-1/2 transform -translate-y-1/2 w-3 sm:w-4 h-px bg-slate-300 opacity-0"
              style={{
                animation: "word-appear 1s ease-out forwards",
                animationDelay: "3.2s",
              }}
            ></div>
            <div
              className="absolute -right-6 sm:-right-8 top-1/2 transform -translate-y-1/2 w-3 sm:w-4 h-px bg-slate-300 opacity-0"
              style={{
                animation: "word-appear 1s ease-out forwards",
                animationDelay: "3.4s",
              }}
            ></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6 opacity-80">
            <Link href={"/visitor"}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.8, ease: "easeInOut" }}
              >
                <Component
                  title="الاشتراك كضيف"
                  description={[
                    "يمكنك التسجيل كضيف للاستمتاع بالحدث والمؤتمر، وحضور الجلسات الحوارية والمشاهدة، دون الحاجة للاشتراك في المسابقة",
                  ]}
                  icon={<IconUser size={60} className="text-emerald-200" />}
                />
              </motion.div>
            </Link>
            <Link href={"/ctf/core"}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.9, ease: "easeInOut" }}
              >
                <Component
                  title="الاشتراك كمتسابق"
                  description={[
                    "يمكنك الاشتراك في المسابقة، سواء بتسجيل فريقك الخاص أو الانضمام إلى فريق موجود، والمنافسة في أكبر مسابقة للأمن السيبراني.",
                  ]}
                  icon={<IconSwords size={60} className="text-emerald-200" />}
                />
              </motion.div>
            </Link>
          </div>
          <div className="text-center">
            <div className="mb-4 w-12 sm:w-16 h-px bg-linear-to-r from-transparent via-slate-300 to-transparent opacity-30 mx-auto"></div>

            <h2 className="text-xs sm:text-sm font-mono font-light text-slate-300 uppercase tracking-[0.2em] opacity-80">
              <motion.div
                className="flex justify-center items-center space-x-4 mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 3.1, ease: "easeInOut" }}
              >
                <Image
                  src="/ministry-of-communication.png"
                  alt="moc-logo"
                  width={50}
                  height={50}
                />
                <Image src="/ncc.png" alt="ncc-logo" width={50} height={50} />
              </motion.div>
              <span className="word-animate" data-delay="3000">
                برعاية
              </span>
              <span className="word-animate" data-delay="3200">
                وزارة الإتصالات العراقية,
              </span>
              <span className="word-animate" data-delay="3400">
                المركز الوطني للأمن السيبراني
              </span>
            </h2>
            <span
              className="word-animate text-sm font-mono font-light"
              data-delay="4000"
            >
              2025 © الحدث الوطني للأمن السيبراني
            </span>
            <div
              className="mt-6 flex justify-center space-x-4 opacity-0"
              style={{
                animation: "word-appear 1s ease-out forwards",
                animationDelay: "4.2s",
              }}
            >
              <div className="w-1 h-1 bg-slate-300 rounded-full opacity-40"></div>
              <div className="w-1 h-1 bg-slate-300 rounded-full opacity-60"></div>
              <div className="w-1 h-1 bg-slate-300 rounded-full opacity-40"></div>
            </div>
          </div>
        </div>

        {/* Responsive Mouse Gradient Size & Blur */}
        <div
          id="mouse-gradient-react"
          className="w-60 h-60 blur-2xl sm:w-80 sm:h-80 sm:blur-3xl md:w-96 md:h-96 md:blur-2xl"
          style={{
            left: mouseGradientStyle.left,
            top: mouseGradientStyle.top,
            opacity: mouseGradientStyle.opacity * 0.6,
          }}
        ></div>

        {ripples.map((ripple) => (
          <div
            key={ripple.id}
            className="ripple-effect"
            style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
          ></div>
        ))}
      </div>
    </>
  );
};

export default DigitalSerenity;
