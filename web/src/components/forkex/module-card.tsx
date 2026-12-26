"use client"

import { useRef } from "react"
import { ArrowUpRight, Lock } from "lucide-react"
import { FaAws } from "react-icons/fa"
import { SiLinux } from "react-icons/si"

const MODULES = {
  linux: {
    n: "01",
    name: "Linux",
    Icon: SiLinux,
    topics: ["Files & folders", "Permissions", "Processes", "Networking"],
  },
  aws: {
    n: "02",
    name: "AWS",
    Icon: FaAws,
    topics: ["EC2 servers", "S3 storage", "VPC networks", "IAM access"],
  },
}

export function ModuleCard({ module }: { module: keyof typeof MODULES }) {
  const { n, name, Icon, topics } = MODULES[module]
  const ref = useRef<HTMLDivElement>(null)

  // move the spotlight with the cursor
  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`)
    ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`)
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className="group relative flex h-64 cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#121214] p-8 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-[0_24px_80px_-24px_rgba(56,189,248,0.35)]"
    >
      {/* cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(56,189,248,0.12), transparent 60%)",
        }}
      />

      <div className="relative flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-full border border-sky-300/30 bg-sky-300/10 transition-all duration-300 group-hover:scale-110 group-hover:border-sky-300/70 group-hover:shadow-[0_0_30px_-4px_rgba(56,189,248,0.7)]">
          <Icon className="size-6 text-sky-100" />
        </span>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-[#ededed]/60">
            <Lock className="size-3" /> bay {n} · offline
          </span>
          <span className="flex size-7 items-center justify-center rounded-full border border-white/10 text-[#ededed]/40 transition-all duration-300 group-hover:rotate-45 group-hover:border-sky-300/50 group-hover:text-sky-300">
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>

      <div className="relative">
        <div className="transition-transform duration-300 ease-out group-hover:-translate-y-16">
          <h3 className="text-3xl font-semibold tracking-tight">{name}</h3>
          <p className="mt-1 text-sm text-[#ededed]/50">Coming soon.</p>
        </div>
        <div className="absolute inset-x-0 bottom-0 translate-y-4 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-[11px] uppercase tracking-wider text-sky-300/80">What you'll learn</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {topics.map((t) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-[#ededed]/75">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
