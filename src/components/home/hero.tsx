"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="site-grid absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.22em] text-violet-400">
            Software engineering / technology
          </p>
          <h1 className="text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-zinc-50 sm:text-6xl lg:text-[4.75rem]">
            Hi, I&apos;m Suleiman.
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-zinc-300 sm:text-2xl sm:leading-9">
            I&apos;m a Computer Science graduate passionate about software
            engineering, building useful digital products, and exploring
            emerging technologies.
          </p>
          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-500">
            I enjoy turning ideas into practical software solutions and
            continuously improving my engineering skills.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/projects"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-violet-500 px-5 text-sm font-medium text-white transition-colors hover:bg-violet-400"
            >
              Explore My Projects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex h-12 items-center justify-center rounded-md border border-zinc-700 px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-white/5"
              aria-label="Open the resume page; PDF download appears when a CV is available"
            >
              Download My CV
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-5">
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-600">
              Connect
            </span>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 transition-colors hover:text-zinc-100"
              aria-label="GitHub profile placeholder"
              title="Configure GitHub profile URL"
            >
              GH
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 transition-colors hover:text-zinc-100"
              aria-label="LinkedIn profile placeholder"
              title="Configure LinkedIn profile URL"
            >
              LI
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[430px] lg:justify-self-end"
        >
          <div className="absolute inset-x-8 bottom-2 h-16 rounded-full bg-violet-500/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/8 bg-zinc-950/40 p-3">
            <Image
              src="/images/suleiman-profile.webp"
              alt="Suleiman Osman Dahir"
              width={698}
              height={714}
              priority
              className="aspect-[698/714] h-auto w-full object-contain"
              sizes="(max-width: 1024px) 90vw, 430px"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
