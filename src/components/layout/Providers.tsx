"use client";
import { NextIntlClientProvider } from "next-intl";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { Locale } from "@/lib/locale";
export default function Providers({
  lang,
  children,
}: {
  lang: Locale;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <NextIntlClientProvider
      locale={lang}
      timeZone="Europe/Budapest"
      messages={{}}
    >
      <MotionConfig reducedMotion="user">
        <motion.div
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.18 }}
        >
          {children}
        </motion.div>
      </MotionConfig>
    </NextIntlClientProvider>
  );
}
