# Forkex

Forkex is a website that teaches DevOps visually. Networking terms and end-to-end flows (how a request travels, how Linux and AWS pieces connect) are animated so a beginner can see them instead of imagining them.

The project has two goals:

1. **Portfolio.** Show DevOps skill with a live site that gets real traffic, deployed with CI/CD onto AWS infrastructure written in Terraform.
2. **Income.** Earn from ads once the site has enough content and traffic.

Progress and the phased plan live in [TRACKER.md](TRACKER.md). Keep it up to date when work is finished.

## Domain

**forkex.in**, registered at GoDaddy. In Phase 2, change its nameservers at GoDaddy to the Route 53 hosted zone's 4 nameservers. Keep the registration at GoDaddy.

## Rules

- **No dates or timelines** in plans, trackers or estimates. Order work by phase and by "done when" criteria only.
- **Beginner first.** Write all lessons and explainers for someone new to tech:
  - plain words and everyday analogies (envelopes, road junctions, front door)
  - at most one technical term per step, shown as a "Tech word" with a one-line meaning
  - Back/Next controls so people go at their own pace
  - deep detail (MAC, TTL, OSI layers) only as an optional extra, never as the default
- **Premium design bar.** Aim for Vercel/Linear/Stripe polish. Use the installed animated libraries (Magic UI, Aceternity UI, shadcn/ui) rather than plain static layouts. Check visual changes with a screenshot before calling them done.
- **Ads must not cheapen the design.** Put ads only in reserved, styled ad slots.

## Theme: Core

The chosen theme is **Core**. It is the homepage, built in `web/src/app/page.tsx`:
- neutral near-black background `#09090b`, white/grey text `#ededed`, neutral borders (`white/10`)
- electric blue (`sky-300`/`sky-400`, `#38bdf8`) for **accents only**: lamp line, buttons, small labels, packets. The user found an all-blue page "too blue", so keep backgrounds and headings neutral
- packet colours: sky `#38bdf8`, indigo `#818cf8`, violet `#c084fc`; emerald for success states
- Geist and Geist Mono fonts
- hero: a lamp effect with particles, "Boot the core."
- traffic section: a boot-log terminal next to a blue globe
- "How the internet works": the packet journey (`web/src/components/forkex/packet-journey.tsx`), a 7-step beginner story of a message cut into 3 packets that cross the internet to an AWS server
- modules section: Linux and AWS cards (`web/src/components/forkex/module-card.tsx`), still empty. On hover: a cursor spotlight, a lift, and "What you'll learn" topics

The earlier Kernel and Signal previews and the theme gallery were removed. Some ui library components they used are kept in `web/src/components/ui/` for reuse in lessons.

## Repo layout

```
forkex/
  CLAUDE.md        this file
  TRACKER.md       phased plan + checklist
  web/             Next.js site (git repo currently lives here; move to root in Phase 0)
  infra/
    bootstrap/     state bucket, GitHub OIDC role (local state first, then migrated to S3)
```

`web/` stack: Next.js 16.5 (App Router, Turbopack, `src/`), React 19, Tailwind CSS 4, TypeScript, `motion` for animation, lucide-react and react-icons for icons.

**Next.js 16 differs from older versions.** Read `web/AGENTS.md` and the guides in `web/node_modules/next/dist/docs/` before writing Next.js code. Two known issues:
- calling `Math.random()` during render in a client component fails the prerender
- a server component can't pass a function prop to a client component, so put such props in a client wrapper (see `core-globe.tsx`)

Library components live in `web/src/components/ui/`. Some were patched locally:
- `lamp.tsx` was recoloured to sky blue
- `background-beams.tsx` uses seeded values instead of `Math.random()`

Forkex's own components live in `web/src/components/forkex/`.

## Languages

- **Site:** TypeScript (Next.js).
- **Infrastructure:** Terraform (HCL).
- **CI/CD:** GitHub Actions (YAML).
- **Scripts:** **Python 3**, using `boto3` for AWS. Examples: deploy helpers, cost reports, log analysis, health checks. Bash only for one-line glue inside workflow steps.

## Commands (run in `web/`)

```bash
npm run dev     # local preview at http://localhost:3000
npm run build   # production build; must pass before any deploy
```

## Infrastructure decisions

- **Personal AWS account only.** The `epik-*` AWS CLI profiles on this machine belong to the user's employer: never use them for Forkex. Forkex stacks use the `forkex` profile and pin `allowed_account_ids` to the personal account.
- **Terraform for all AWS infrastructure,** including the GitHub OIDC role (`infra/bootstrap`). The one exception is the AWS Budgets alert, which the user set up by hand in the console. State lives in S3 with versioning, encryption and native locking (`use_lockfile`), with no DynamoDB table.
- **Stage A (first go-live):** the site is built as static files (`output: "export"`) and served as Route 53 → CloudFront (HTTPS via ACM) → private S3 bucket (OAC).
  - The ACM certificate for CloudFront must be in `us-east-1`, so Terraform needs a second provider for that region.
  - The home region is `ap-south-1` (Mumbai).
- **Stage B (only when a feature needs a server):** CloudFront → ALB → ECS Fargate (Docker).
  - Avoid a NAT gateway and EKS; they cost too much for this project.
- **CI/CD on GitHub Actions:**
  - AWS sign-in through OIDC, never stored access keys
  - checks on every PR: lint, type-check, build, `terraform fmt`/`validate`, `tflint`, an IaC security scan
  - `terraform plan` posted as a PR comment
  - a manual approval before `terraform apply` on production
- **Go live early,** with the modules still "coming soon". Site age helps with search ranking and AdSense approval, and every later change ships through the pipeline.
- **Cost guardrails:** AWS Budgets alerts at about $10 and $25, set up by hand in the console (not in Terraform).

## Monetisation plan

- **Before applying for ads:** add About, Privacy and Contact pages, a cookie consent banner (Google requires one for visitors from Europe and the UK), and `ads.txt`.
- **Apply to Google AdSense** only once both modules have plenty of complete lessons (rule of thumb: 20 or more full pages). An empty or thin site gets rejected.
- **Consider EthicalAds or Carbon Ads.** They suit a developer audience better and fit the premium look.
- **Add affiliate links** (cloud hosting, course referrals) as well.
- **Meta does not place ads on websites.** Meta or Google ad campaigns are only for promoting the site, later.
