"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { HeroSlider } from "./HeroSlider";
import { HeroSocialPins } from "./HeroSocialPins";

const CYAN = "#00e5ff";

const LINE_URL =
  process.env.NEXT_PUBLIC_LINE_ADD_URL ?? "https://line.me/ti/p/1b_FFfIqvY";

type Props = {
  /** Gallery image URLs for hero background carousel */
  imageUrls?: string[];
};

export function HeroSection({ imageUrls = [] }: Props) {
  const { t, locale } = useLanguage();

  const shopHref = locale === "zh-TW" ? "/zh-TW/shop" : "/shop";
  const permanentMakeupHref =
    locale === "zh-TW" ? "/zh-TW/permanent-makeup" : "/permanent-makeup";

  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-charcoal">
      <HeroSlider imageUrls={imageUrls} intervalMs={5000} />

      <motion.nav
        aria-label="Social"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 top-6 z-20 flex justify-center"
      >
        <HeroSocialPins />
      </motion.nav>

      <div className="relative z-10 flex min-h-[100dvh] flex-col justify-end px-8 pb-24 pt-32 md:px-16 lg:px-24">
        <div className="mx-auto w-full max-w-5xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-bold leading-[1.08] tracking-tight text-ivory sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Casper Tattoo
            <br />
            <span style={{ color: CYAN }}>Kaohsiung</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-8 max-w-lg text-[17px] leading-relaxed text-ivory/80"
          >
            {t("hero.tagline")}
            <span className="mt-3 block">
              {t("hero.services")
                .split("\n")
                .map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-none border-2 px-10 py-3.5 text-[13px] font-semibold tracking-[0.15em] uppercase transition-colors sm:py-4"
              style={{
                borderColor: CYAN,
                backgroundColor: CYAN,
                color: "#0a0a0a",
              }}
            >
              {t("hero.bookSession").toUpperCase()}
            </Link>
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("hero.askQuestionAria")}
              className="inline-flex items-center justify-center gap-2 rounded-none border-2 border-ivory/40 px-10 py-3.5 text-[13px] font-semibold tracking-[0.15em] uppercase text-ivory/90 transition-colors hover:border-ivory/60 hover:bg-ivory/5 hover:text-ivory sm:py-4"
            >
              <LineMark />
              {t("hero.askQuestion").toUpperCase()}
            </a>
            <Link
              href={shopHref}
              className="inline-flex items-center justify-center rounded-none border-2 border-ivory/40 px-10 py-3.5 text-[13px] font-semibold tracking-[0.15em] uppercase text-ivory/90 transition-colors hover:border-ivory/60 hover:bg-ivory/5 hover:text-ivory sm:py-4"
            >
              {t("nav.shop").toUpperCase()}
            </Link>
            <Link
              href={permanentMakeupHref}
              className="inline-flex items-center justify-center rounded-none border-2 border-ivory/40 px-10 py-3.5 text-[13px] font-semibold tracking-[0.15em] uppercase text-ivory/90 transition-colors hover:border-ivory/60 hover:bg-ivory/5 hover:text-ivory sm:py-4"
            >
              {t("hero.permanentMakeup").toUpperCase()}
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 h-px w-8 -translate-x-1/2 bg-ivory/30"
      />
    </section>
  );
}

function LineMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
    </svg>
  );
}
