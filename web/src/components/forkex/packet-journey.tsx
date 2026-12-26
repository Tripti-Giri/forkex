"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useInView } from "motion/react"
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Laptop,
  Mail,
  Pause,
  Play,
  Server,
  ShieldCheck,
  Wifi,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/* Scene (coordinates live in a 1000 x 400 viewBox)                    */
/* ------------------------------------------------------------------ */

const W = 1000
const H = 400

type NodeId = "laptop" | "router" | "isp" | "j1" | "j2" | "j3" | "j4" | "j5" | "guard" | "server"

type SceneNode = { x: number; y: number; Icon?: LucideIcon; label?: string; junction?: boolean }

const NODES: Record<NodeId, SceneNode> = {
  laptop: { x: 85, y: 215, Icon: Laptop, label: "Your laptop" },
  router: { x: 200, y: 215, Icon: Wifi, label: "Wi-Fi router" },
  isp: { x: 335, y: 215, Icon: Building2, label: "Internet provider" },
  j1: { x: 450, y: 125, junction: true },
  j2: { x: 450, y: 305, junction: true },
  j3: { x: 552, y: 215, junction: true },
  j4: { x: 655, y: 125, junction: true },
  j5: { x: 655, y: 305, junction: true },
  guard: { x: 810, y: 215, Icon: ShieldCheck, label: "Security check" },
  server: { x: 925, y: 215, Icon: Server, label: "Website server" },
}

const LINKS: [NodeId, NodeId][] = [
  ["laptop", "router"],
  ["router", "isp"],
  ["isp", "j1"],
  ["isp", "j2"],
  ["isp", "j3"],
  ["j1", "j3"],
  ["j2", "j3"],
  ["j1", "j4"],
  ["j2", "j5"],
  ["j3", "j4"],
  ["j3", "j5"],
  ["j4", "guard"],
  ["j5", "guard"],
  ["guard", "server"],
]

const ZONES = [
  { x: 24, w: 238, label: "Your home" },
  { x: 278, w: 452, label: "The internet" },
  { x: 746, w: 230, label: "The website's home · AWS" },
]

/* three packets, three colours, three different roads */
const PACKETS = [
  { n: 1, color: "56,189,248", road: ["isp", "j1", "j4", "guard"] as NodeId[], time: 1.9 },
  { n: 2, color: "129,140,248", road: ["isp", "j3", "j5", "guard"] as NodeId[], time: 1.6 },
  { n: 3, color: "192,132,252", road: ["isp", "j2", "j5", "guard"] as NodeId[], time: 1.3 },
]

/* ------------------------------------------------------------------ */
/* The story                                                            */
/* ------------------------------------------------------------------ */

const STEPS = [
  {
    title: "You ask for a website",
    body: "You type forkex.in and press Enter. Your laptop now has a message to send: “Please show me the homepage.”",
    word: "Request",
    meaning: "a message asking a computer somewhere for something.",
  },
  {
    title: "The message is cut into small packets",
    body: "Messages don't travel in one big piece. Your laptop cuts it into small numbered pieces and writes the website's address on each one, just like envelopes.",
    word: "Packet",
    meaning: "a small piece of data with a “to” and “from” address on it.",
  },
  {
    title: "Your Wi-Fi router sends them out",
    body: "The packets go from your laptop to your Wi-Fi router. Think of it as the front door between your home and the rest of the internet.",
    word: "Router",
    meaning: "a device that passes packets along toward where they're going.",
  },
  {
    title: "Your internet provider picks them up",
    body: "The company you pay for internet (like Jio or Airtel) carries the packets out of your area and into the wider internet.",
    word: "ISP",
    meaning: "Internet Service Provider: the company that connects you to the internet.",
  },
  {
    title: "They hop across the internet",
    body: "The internet is a giant web of routers, like road junctions. At every junction the address is read and the packet is sent one step closer. Each packet can take a different road!",
    word: "Routing",
    meaning: "choosing the next stop for a packet, one hop at a time.",
  },
  {
    title: "A security check lets them in",
    body: "Before entering the website's home on AWS, a security check makes sure the packets are allowed in. They arrived out of order, and that's fine: every packet is numbered.",
    word: "Firewall",
    meaning: "a set of rules that decides which traffic is allowed in.",
  },
  {
    title: "The server puts them back together",
    body: "The website's server rebuilds the message in the right order, reads it, and sends the homepage back to you the same way. The whole trip takes about 30 milliseconds, faster than a blink.",
    word: "Server",
    meaning: "a computer that's always on, waiting to answer requests.",
  },
]

const LAST = STEPS.length - 1
const DWELL = [3000, 3600, 3200, 3200, 4200, 3800, 4800]

/* ------------------------------------------------------------------ */

const pos = (x: number, y: number) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` })

const above = (id: NodeId, i: number) => {
  const n = NODES[id]
  return { x: n.x + (i - 1) * 34, y: n.y - (n.junction ? 40 : 62) }
}

function packetTarget(i: number, step: number) {
  const p = PACKETS[i]
  if (step === 0) {
    const a = above("laptop", 1)
    return { ...pos(a.x, a.y + 20), opacity: 0, scale: 0.4 }
  }
  if (step === 1) return { ...pos(above("laptop", i).x, above("laptop", i).y), opacity: 1, scale: 1 }
  if (step === 2) return { ...pos(above("router", i).x, above("router", i).y), opacity: 1, scale: 1 }
  if (step === 3) return { ...pos(above("isp", i).x, above("isp", i).y), opacity: 1, scale: 1 }
  if (step === 4) {
    const pts = p.road.map((id) => above(id, id === "isp" || id === "guard" ? i : 1))
    return {
      left: pts.map((q) => `${(q.x / W) * 100}%`),
      top: pts.map((q) => `${(q.y / H) * 100}%`),
      opacity: 1,
      scale: 1,
    }
  }
  if (step === 5) return { ...pos(above("guard", i).x, above("guard", i).y), opacity: 1, scale: 1 }
  const s = NODES.server
  return { ...pos(s.x, s.y), opacity: 0, scale: 0.3 }
}

function packetTransition(i: number, step: number) {
  if (step === 1) return { duration: 0.45, delay: 0.3 + i * 0.22, ease: "backOut" as const }
  if (step === 4) return { duration: PACKETS[i].time, ease: "easeInOut" as const }
  if (step === 6) return { duration: 0.65, delay: 0.2 + i * 0.15, ease: "easeIn" as const }
  return { duration: 0.8, delay: i * 0.08, ease: [0.65, 0, 0.35, 1] as const }
}

/* which links are lit, and in which colour */
function litLinks(step: number) {
  const lit: { a: NodeId; b: NodeId; color: string; delay: number; dur: number }[] = []
  const accent = "56,189,248"
  if (step >= 2) lit.push({ a: "laptop", b: "router", color: accent, delay: 0, dur: 0.8 })
  if (step >= 3) lit.push({ a: "router", b: "isp", color: accent, delay: 0, dur: 0.8 })
  if (step >= 4)
    PACKETS.forEach((p) => {
      for (let k = 1; k < p.road.length; k++) {
        const seg = p.time / (p.road.length - 1)
        lit.push({ a: p.road[k - 1], b: p.road[k], color: p.color, delay: step === 4 ? (k - 1) * seg : 0, dur: seg })
      }
    })
  if (step >= 6) lit.push({ a: "guard", b: "server", color: accent, delay: 0, dur: 0.6 })
  return lit
}

/* ------------------------------------------------------------------ */

export function PacketJourney({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const started = useInView(ref, { once: true, amount: 0.35 })
  const visible = useInView(ref, { amount: 0.2 })
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!started || !auto || !visible) return
    const t = window.setTimeout(() => setStep((s) => (s === LAST ? 0 : s + 1)), DWELL[step])
    return () => window.clearTimeout(t)
  }, [step, auto, visible, started])

  const go = (i: number) => {
    setAuto(false)
    setStep(Math.max(0, Math.min(LAST, i)))
  }

  const s = STEPS[step]
  const activeNodes: NodeId[] = [["laptop"], ["laptop"], ["router"], ["isp"], ["j1", "j3", "j2", "j4", "j5"], ["guard"], ["server"]][step] as NodeId[]

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0e] shadow-[0_40px_120px_-40px_rgba(56,189,248,0.10)]",
        className,
      )}
    >
      {/* scene */}
      <div className="overflow-x-auto">
        <div className="relative aspect-[1000/400] min-w-[820px]">
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full">
            <defs>
              <radialGradient id="pj-net" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="rgba(56,189,248,0.04)" />
                <stop offset="100%" stopColor="rgba(56,189,248,0.01)" />
              </radialGradient>
            </defs>

            {ZONES.map((z, i) => (
              <g key={z.label}>
                <rect
                  x={z.x}
                  y={28}
                  width={z.w}
                  height={350}
                  rx={26}
                  fill={i === 1 ? "url(#pj-net)" : "rgba(237,237,237,0.02)"}
                  stroke="rgba(237,237,237,0.08)"
                />
                <text x={z.x + z.w / 2} y={60} textAnchor="middle" fill="rgba(237,237,237,0.55)" fontSize="13" fontWeight="500">
                  {z.label}
                </text>
              </g>
            ))}

            {LINKS.map(([a, b]) => (
              <line
                key={`${a}-${b}`}
                x1={NODES[a].x}
                y1={NODES[a].y}
                x2={NODES[b].x}
                y2={NODES[b].y}
                stroke="rgba(237,237,237,0.1)"
                strokeWidth={2}
                strokeLinecap="round"
              />
            ))}

            {litLinks(step).map((l) => (
              <motion.line
                key={`${l.a}-${l.b}-${l.color}`}
                x1={NODES[l.a].x}
                y1={NODES[l.a].y}
                x2={NODES[l.b].x}
                y2={NODES[l.b].y}
                stroke={`rgba(${l.color},0.75)`}
                strokeWidth={3}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: l.dur, delay: l.delay, ease: "linear" }}
              />
            ))}

            <text x={552} y={365} textAnchor="middle" fill="rgba(237,237,237,0.35)" fontSize="11.5">
              each dot is a router: a road junction for packets
            </text>
          </svg>

          {/* places */}
          {(Object.keys(NODES) as NodeId[]).map((id) => {
            const n = NODES[id]
            const active = started && activeNodes.includes(id)
            if (n.junction)
              return (
                <div
                  key={id}
                  className={cn(
                    "absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-500",
                    active ? "border-sky-300 bg-sky-300/30 shadow-[0_0_20px_rgba(56,189,248,0.6)]" : "border-[#ededed]/20 bg-[#121214]",
                  )}
                  style={pos(n.x, n.y)}
                />
              )
            const done = id === "server" && step === LAST
            const Icon = done ? CheckCircle2 : n.Icon!
            return (
              <div key={id} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={pos(n.x, n.y)}>
                <div
                  className={cn(
                    "flex size-16 items-center justify-center rounded-2xl border bg-[#121214] transition-all duration-500",
                    active
                      ? done
                        ? "border-emerald-300/70 text-emerald-300 shadow-[0_0_40px_-4px_rgba(52,211,153,0.6)]"
                        : "border-sky-300/70 text-sky-200 shadow-[0_0_40px_-4px_rgba(56,189,248,0.6)]"
                      : "border-[#ededed]/12 text-[#ededed]/55",
                  )}
                >
                  <Icon className="size-7" />
                </div>
                <span
                  className={cn(
                    "absolute top-full mt-2.5 whitespace-nowrap text-[13px] transition-colors",
                    active ? "text-[#ededed]" : "text-[#ededed]/50",
                  )}
                >
                  {n.label}
                </span>
              </div>
            )
          })}

          {/* speech bubbles */}
          <AnimatePresence>
            {started && step === 0 && (
              <Bubble key="ask" x={NODES.laptop.x} y={NODES.laptop.y - 66}>
                Show me forkex.in
              </Bubble>
            )}
            {step === LAST && (
              <Bubble key="done" x={NODES.server.x - 40} y={NODES.server.y - 66} delay={1.1} green>
                Got it! Sending the page back
              </Bubble>
            )}
          </AnimatePresence>

          {/* the packets */}
          {started &&
            PACKETS.map((p, i) => (
              <motion.div
                key={p.n}
                className="pointer-events-none absolute z-10"
                initial={packetTarget(i, 0)}
                animate={packetTarget(i, step)}
                transition={packetTransition(i, step)}
              >
                <div
                  className="flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-lg border px-1.5 py-1 text-[11px] font-semibold"
                  style={{
                    borderColor: `rgba(${p.color},0.8)`,
                    backgroundColor: `rgba(${p.color},0.16)`,
                    color: `rgb(${p.color})`,
                    boxShadow: `0 0 18px rgba(${p.color},0.45)`,
                  }}
                >
                  <Mail className="size-3.5" />
                  {p.n}
                </div>
              </motion.div>
            ))}
        </div>
      </div>

      {/* story */}
      <div className="grid gap-8 border-t border-white/10 p-6 md:grid-cols-[1fr_300px] md:p-8">
        <div className="flex min-h-[300px] flex-col">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-sky-400/15 px-3 py-1 text-xs font-medium text-sky-300">
              Step {step + 1} of {STEPS.length}
            </span>
            <button
              onClick={() => setAuto((a) => !a)}
              className="inline-flex items-center gap-1.5 text-xs text-[#ededed]/45 hover:text-sky-200"
            >
              {auto ? <Pause className="size-3" /> : <Play className="size-3" />}
              {auto ? "Pause" : "Auto-play"}
            </button>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="flex-1"
            >
              <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">{s.title}</h3>
              <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-[#ededed]/70">{s.body}</p>
              <p className="mt-5 inline-flex flex-wrap items-baseline gap-x-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-[#ededed]/60">
                <span className="text-xs uppercase tracking-wider text-sky-300/80"></span>
                <span className="font-semibold text-[#ededed]">{s.word}</span>
                <span>· {s.meaning}</span>
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center gap-4">
            <button
              onClick={() => go(step - 1)}
              disabled={step === 0}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#ededed]/15 px-5 text-sm hover:bg-white/5 disabled:opacity-30"
            >
              <ArrowLeft className="size-4" /> Back
            </button>
            <div className="flex gap-1.5">
              {STEPS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  aria-label={`Go to step ${i + 1}`}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === step ? "w-6 bg-sky-400" : i < step ? "w-2 bg-sky-400/50" : "w-2 bg-[#ededed]/15",
                  )}
                />
              ))}
            </div>
            <button
              onClick={() => go(step === LAST ? 0 : step + 1)}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-sky-400 px-5 text-sm font-semibold text-[#0a0a0a] hover:bg-sky-300"
            >
              {step === LAST ? "Start again" : "Next"} <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <Envelope step={step} />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */

function Bubble({
  x,
  y,
  children,
  delay = 0.2,
  green,
}: {
  x: number
  y: number
  children: React.ReactNode
  delay?: number
  green?: boolean
}) {
  return (
    <motion.div
      className="absolute z-20"
      style={pos(x, y)}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ delay, duration: 0.35, ease: "backOut" }}
    >
      <div
        className={cn(
          "-translate-x-1/2 -translate-y-full whitespace-nowrap rounded-2xl rounded-bl-sm px-3.5 py-2 text-[13px] font-medium",
          green ? "bg-emerald-400 text-[#04150d]" : "bg-[#ededed] text-[#0a0a0a]",
        )}
      >
        {children}
      </div>
    </motion.div>
  )
}

/* what a packet looks like, explained as an envelope */
function Envelope({ step }: { step: number }) {
  const mode = step === 0 ? "whole" : step === LAST ? "rebuilt" : "packet"
  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-[#ededed]/40">
        {mode === "whole" ? "Your message" : mode === "rebuilt" ? "Message rebuilt" : "Look inside packet 1"}
      </p>
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="mt-4"
        >
          {mode === "whole" && (
            <div className="rounded-xl bg-[#ededed] p-4 text-[#0a0a0a]">
              <p className="text-sm leading-relaxed">“Please show me the homepage of forkex.in”</p>
              <p className="mt-3 text-xs text-[#0a0a0a]/55">Too big to send in one go…</p>
            </div>
          )}
          {mode === "packet" && (
            <div className="relative overflow-hidden rounded-xl border border-sky-300/50 bg-sky-300/[0.08] p-4">
              <div className="flex items-center justify-between text-sky-300">
                <Mail className="size-5" />
                <span className="rounded-md bg-sky-300/20 px-2 py-0.5 text-xs font-semibold">piece 1 of 3</span>
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#ededed]/45">To</dt>
                  <dd className="text-[#ededed]">forkex.in</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#ededed]/45">From</dt>
                  <dd className="text-[#ededed]">your laptop</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#ededed]/45">Inside</dt>
                  <dd className="text-[#ededed]">“Please show me…”</dd>
                </div>
              </dl>
            </div>
          )}
          {mode === "rebuilt" && (
            <div className="rounded-xl border border-emerald-300/40 bg-emerald-300/[0.07] p-4">
              <div className="flex gap-1.5">
                {PACKETS.map((p) => (
                  <span
                    key={p.n}
                    className="rounded-md px-2 py-0.5 text-xs font-semibold"
                    style={{ backgroundColor: `rgba(${p.color},0.2)`, color: `rgb(${p.color})` }}
                  >
                    {p.n}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#ededed]">“Please show me the homepage of forkex.in”</p>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-emerald-300">
                <CheckCircle2 className="size-3.5" /> all pieces arrived, in order
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
