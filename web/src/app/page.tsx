import Link from "next/link"
import { ArrowRight, Bot } from "lucide-react"

import { CoreGlobe } from "@/components/forkex/core-globe"
import { ModuleCard } from "@/components/forkex/module-card"
import { PacketJourney } from "@/components/forkex/packet-journey"
import { LampContainer } from "@/components/ui/lamp"
import { Particles } from "@/components/ui/particles"
import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/ui/terminal"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090b] text-[#ededed]">
      <header className="absolute inset-x-0 top-0 z-[60] mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-full border border-sky-400/40 bg-sky-400/10">
            <Bot className="size-4 text-sky-300" />
          </span>
          forkex
        </Link>
        <nav className="hidden gap-8 text-sm text-[#ededed]/60 md:flex">
          <a href="#modules" className="hover:text-white">Modules</a>
          <a href="#traffic" className="hover:text-white">Traffic</a>
          <a href="#flows" className="hover:text-white">Packet journey</a>
        </nav>
        <a href="#modules" className="rounded-full border border-sky-400/40 px-4 py-2 text-sm text-sky-200 hover:bg-sky-400/10">
          Start learning
        </a>
      </header>

      {/* hero */}
      <LampContainer className="min-h-[52rem] rounded-none">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-sky-300/90">system core · online</p>
        <h1 className="mt-6 bg-gradient-to-b from-[#ffffff] to-[#a1a1aa] bg-clip-text text-center text-6xl font-semibold tracking-[-0.045em] text-transparent md:text-8xl">
          Boot the core.
        </h1>
        <div className="relative mt-2 h-16 w-[36rem] max-w-full">
          <Particles
            className="absolute inset-0 [mask-image:radial-gradient(260px_60px_at_top,white,transparent)]"
            quantity={120}
            size={0.6}
            color="#38bdf8"
            staticity={30}
          />
        </div>
        <p className="max-w-xl text-center text-lg leading-relaxed text-[#ededed]/65">
          Step inside the machine. Watch Linux schedule, AWS route, and pipelines ship: every
          DevOps flow drawn live, hop by hop.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="#modules" className="inline-flex h-12 items-center rounded-full bg-sky-400 px-7 text-sm font-semibold text-[#0a0a0a] shadow-[0_0_50px_-10px_rgba(56,189,248,0.9)] hover:bg-sky-300">
            Initiate boot
          </a>
          <a href="#traffic" className="group inline-flex h-12 items-center gap-2 rounded-full border border-[#ededed]/15 px-6 text-sm hover:bg-white/5">
            See live traffic <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </LampContainer>

      {/* boot log + globe */}
      <section id="traffic" className="relative z-10 mx-auto -mt-72 grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
        <Terminal className="h-auto max-h-none max-w-none border-white/10 bg-black/60 font-mono text-[13px]">
          <TypingAnimation className="text-sky-200">$ dmesg | grep forkex</TypingAnimation>
          <AnimatedSpan className="text-[#ededed]/70">[0.000] forkex: core warming up</AnimatedSpan>
          <AnimatedSpan className="text-[#ededed]/70">[0.112] net: vpc 10.0.0.0/16 attached</AnimatedSpan>
          <AnimatedSpan className="text-[#ededed]/70">[0.204] mod: linux.ko registered (empty)</AnimatedSpan>
          <AnimatedSpan className="text-[#ededed]/70">[0.209] mod: aws.ko registered (empty)</AnimatedSpan>
          <AnimatedSpan className="text-sky-300">[0.318] edge: cloudfront accepting requests</AnimatedSpan>
          <TypingAnimation className="text-[#ededed]/50">core ready. awaiting operator.</TypingAnimation>
        </Terminal>
        <div className="flex flex-col items-center">
          <div className="relative aspect-square w-full max-w-[460px]">
            <CoreGlobe className="absolute inset-0 max-w-none" />
          </div>
          <p className="mt-2 font-mono text-xs text-[#ededed]/50">where requests come from · wired to real edge logs</p>
        </div>
      </section>

      {/* packet journey */}
      <section id="flows" className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">How the internet works</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-[-0.03em]">What happens when you open a website?</h2>
        <p className="mt-4 max-w-2xl text-[#ededed]/60">
          Follow your message from your laptop to a website's server, one simple step at a time. No experience needed.
        </p>
        <PacketJourney className="mt-12" />
      </section>

      {/* modules */}
      <section id="modules" className="mx-auto max-w-6xl px-6 pb-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">Modules</p>
        <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em]">Two bays. Awaiting payload.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <ModuleCard module="linux" />
          <ModuleCard module="aws" />
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-10 font-mono text-xs text-[#ededed]/40">
          <span>forkex · core v1</span>
          <span>cloudfront → alb → ec2 · deployed by ci/cd</span>
        </div>
      </footer>
    </main>
  )
}
