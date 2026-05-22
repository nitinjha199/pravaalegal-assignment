"use client";

import { useEffect, useState } from "react";
import {
  BadgeDollarSign,
  FileText,
  Gavel,
  ListChecks,
  Moon,
  Sun,
} from "lucide-react";
import { FloatingCard } from "@/components/FloatingCard";

export default function Page() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;

    const saved = localStorage.getItem("theme");

    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    const nextIsDark = saved
      ? saved === "dark"
      : prefersDark;

    root.classList.toggle("dark", nextIsDark);

    setIsDark(nextIsDark);
  }, []);

  function toggleTheme() {
    const root = document.documentElement;

    const nextIsDark = !isDark;

    root.classList.toggle("dark", nextIsDark);

    localStorage.setItem(
      "theme",
      nextIsDark ? "dark" : "light"
    );

    setIsDark(nextIsDark);
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-white text-[#6f74a9] dark:bg-[#0f1220] dark:text-[#a5afd7]">
      <DecorativeBlobs />

      <section className="relative mx-auto max-w-[1240px] px-4 pb-10 pt-6 sm:px-6 md:px-10 md:pt-8 lg:h-full lg:px-16 lg:pt-10">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="absolute right-4 top-4 z-30 inline-flex items-center gap-2 rounded-full border border-[#cfd6ea] bg-white/90 px-3 py-1.5 text-xs font-medium text-[#49558f] shadow-[0_8px_20px_rgba(61,79,150,0.16)] backdrop-blur-sm transition hover:scale-[1.02] dark:border-[#33406d] dark:bg-[#1a2140]/90 dark:text-[#d5ddff] sm:right-6 sm:top-6 sm:px-4 sm:py-2 sm:text-sm md:right-10 md:top-8 lg:right-16"
        >
          {isDark ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}

          {isDark ? "Light" : "Dark"}
        </button>

        <div className="relative z-20 max-w-[580px] self-start fade-up enter-d1">
          <h1
            className="text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#7377a8] dark:text-[#b3bce5] sm:text-[43px] lg:text-[56px]"
            style={{ wordSpacing: "0.08em" }}
          >
            A single platform to
            <br />
            <span className="font-semibold text-[#6971aa] dark:text-[#d4ddff]">
              manage
            </span>{" "}
            every part of
            <br />
            your{" "}
            <span className="font-semibold text-[#6971aa] dark:text-[#d4ddff]">
              legal work
            </span>
          </h1>

          <p
            className="mt-6 max-w-[460px] text-[16px] font-medium leading-[1.45] text-[#3955ff] dark:text-[#88a0ff] sm:text-[18px] lg:text-[19px]"
            style={{ wordSpacing: "0.06em" }}
          >
            Track matters, coordinate schedules, manage
            clients, centralize documents, and handle
            communication - all in one system.
          </p>

          {/* Mobile Cards */}
          <div className="relative mt-8 h-[500px] lg:hidden">
            <FloatingCard
              className="absolute right-1 top-2 h-[72px] w-[250px] px-4 float-mid card-hover [&>span:first-child]:h-7 [&>span:first-child]:w-7 [&>span:first-child_svg]:h-4 [&>span:first-child_svg]:w-4 [&>span:last-child]:text-[18px]"
              color="blue"
              icon={BadgeDollarSign}
              label="Billing"
              rotation={9}
              delay={0.12}
            />

            <FloatingCard
              className="absolute left-0 top-[108px] h-[72px] w-[230px] px-4 float-slow card-hover [&>span:first-child]:h-7 [&>span:first-child]:w-7 [&>span:first-child_svg]:h-4 [&>span:first-child_svg]:w-4 [&>span:last-child]:text-[18px]"
              color="orange"
              icon={Gavel}
              label="Matters"
              rotation={-10}
              delay={0.2}
            />

            <FloatingCard
              className="absolute right-0 top-[206px] h-[82px] w-[280px] px-3 float-slow card-hover"
              color="lavender"
              variant="portal"
              name="John Doe - Portal"
              message="Hey! Could you please review a document for me?"
              meta="MAT-2233 - 2 h ago"
              avatarSrc="/icons/flaticon-avatar.png"
              rotation={3}
              delay={0.28}
            />

            <FloatingCard
              className="absolute left-4 top-[316px] h-[72px] w-[220px] px-4 float-mid card-hover [&>span:first-child]:h-7 [&>span:first-child]:w-7 [&>span:first-child_svg]:h-4 [&>span:first-child_svg]:w-4 [&>span:last-child]:text-[18px]"
              color="dark"
              icon={ListChecks}
              label="Tasks"
              delay={0.36}
            />

            <FloatingCard
              className="absolute right-[-8px] top-[414px] h-[72px] w-[260px] px-4 float-mid card-hover [&>span:first-child]:h-7 [&>span:first-child]:w-7 [&>span:first-child_svg]:h-4 [&>span:first-child_svg]:w-4 [&>span:last-child]:text-[18px]"
              color="dark"
              icon={FileText}
              label="Documents"
              rotation={-8}
              delay={0.44}
            />
          </div>
        </div>

        {/* Desktop Cards */}
        <div className="absolute inset-0 z-10 hidden lg:block">
          <FloatingCard
            className="absolute right-[160px] top-[290px] w-[430px] float-mid card-hover [&>span:last-child]:text-[26px]"
            color="blue"
            icon={BadgeDollarSign}
            label="Billing"
            rotation={11}
            delay={0.12}
          />

          <FloatingCard
            className="absolute left-[240px] top-[430px] w-[360px] float-slow card-hover [&>span:last-child]:text-[26px]"
            color="orange"
            icon={Gavel}
            label="Matters"
            rotation={-11}
            delay={0.2}
          />

          <FloatingCard
            className="absolute left-[620px] top-[430px] h-[96px] w-[390px] float-slow card-hover"
            color="lavender"
            variant="portal"
            name="John Doe - Portal"
            message="Hey! Could you please review a document for me?"
            meta="MAT-2233 - 2 h ago"
            avatarSrc="/icons/flaticon-avatar.png"
            rotation={4}
            delay={0.28}
          />

          <FloatingCard
            className="absolute left-[calc(50%-180px)] top-[572px] w-[360px] float-mid card-hover [&>span:last-child]:text-[26px]"
            color="dark"
            icon={ListChecks}
            label="Tasks"
            rotation={0}
            delay={0.36}
          />

          <FloatingCard
            className="absolute right-[-82px] top-[540px] w-[480px] float-mid card-hover [&>span:last-child]:text-[26px]"
            color="dark"
            icon={FileText}
            label="Documents"
            rotation={-8}
            delay={0.44}
          />
        </div>
      </section>
    </main>
  );
}

function DecorativeBlobs() {
  return (
    <>
      <div className="absolute -left-20 bottom-[230px] h-[56px] w-[190px] -rotate-[10deg] rounded-full bg-[#e7ecf8] blur-[0.5px] dark:bg-[#20284a] lg:-left-28 lg:bottom-[290px] lg:h-[88px] lg:w-[280px]" />

      <div className="absolute -left-12 bottom-[150px] h-[56px] w-[210px] rounded-full bg-[#e7ecf8] blur-[0.5px] dark:bg-[#20284a] lg:-left-16 lg:bottom-[180px] lg:h-[88px] lg:w-[300px]" />

      <div className="absolute -left-6 bottom-[80px] h-[56px] w-[300px] rounded-full bg-[#e7ecf8] blur-[0.5px] dark:bg-[#20284a] lg:-left-8 lg:bottom-[70px] lg:h-[88px] lg:w-[480px]" />

      <div className="absolute right-[-58px] top-[96px] h-[56px] w-[180px] rotate-[8deg] rounded-full bg-[#e7ecf8] blur-[0.5px] dark:bg-[#242d54] lg:right-[-78px] lg:top-[112px] lg:h-[88px] lg:w-[280px]" />

      <div className="absolute right-[-34px] top-[180px] h-[56px] w-[260px] rounded-full bg-[#e7ecf8] blur-[0.5px] dark:bg-[#242d54] lg:right-[-45px] lg:top-[224px] lg:h-[88px] lg:w-[400px]" />

      <div className="absolute right-[-20px] top-[265px] h-[56px] w-[200px] rounded-full bg-[#e7ecf8] blur-[0.5px] dark:bg-[#242d54] lg:right-[-24px] lg:top-[334px] lg:h-[88px] lg:w-[300px]" />
    </>
  );
}