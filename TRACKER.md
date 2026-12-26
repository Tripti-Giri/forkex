# Forkex tracker

Phased plan for Forkex. Work goes in order of phase, and each phase has a "done when" line. There are no dates.

**Status key:** ✅ done · 🟡 in progress · ⬜ not started
**Owner:** **You** = needs your accounts, money or decisions · **Claude** = can be built in the repo

## Overview

| Phase | What it is | Status |
|---|---|---|
| Design | Pick the theme and build the first visual | ✅ |
| 0 | Foundations: domain, GitHub, AWS account, Terraform state | 🟡 |
| 1 | Finish the Core site shell | 🟡 |
| 2 | Go live on AWS with Terraform | ⬜ |
| 3 | Harden the CI/CD pipeline | ⬜ |
| 4 | Content and traffic | ⬜ |
| 5 | Monitoring and reliability | ⬜ |
| 6 | Make money | ⬜ |
| 7 | Level up the infrastructure (Stage B) | ⬜ |

---

## Design ✅

- [x] Explore theme directions (canvas mockups were rejected as not premium enough)
- [x] Build 3 animated previews with Magic UI, Aceternity UI and shadcn (Kernel, Signal, Core)
- [x] Pick a theme: **Core**
- [x] Replace "Flows" with a packet-journey animation
- [x] Rewrite the packet journey for beginners: 7 steps, plain words, one "Tech word" per step
- [x] Write the phased plan, with AWS infrastructure in Terraform
- [x] Recolour Core from gold to electric blue (accents only, neutral base)
- [x] Speed up the packet journey; add hover effects to the module cards

## Phase 0: Foundations 🟡

- [x] **You:** buy the domain: **forkex.in** (GoDaddy)
- [ ] **You:** secure the AWS account
  - root user: MFA on, then stop using it
  - create an IAM Identity Center user for daily work
- [x] **You:** set up budget alerts at $10 / $25 (done by hand in the AWS console, not in Terraform)
- [x] **You:** create the GitHub repo (public, so recruiters can see it): github.com/Tripti-Giri/forkex
- [x] **You:** move git from `web/` to the project root (monorepo: `web/` + `infra/`) and make the first proper commit (pushed; commits use the personal email)
- [x] Root `.gitignore` (blocks tfvars, Terraform state, `.env`, `notes/`)
- [x] First security check: no secrets in the repo or its history (gitleaks), Terraform scanned (trivy), 0 npm vulnerabilities
- [ ] **Claude:** README stub and the `infra/` folder skeleton
- [x] **Claude:** write the Terraform bootstrap (`infra/bootstrap`, validated)
- [x] **You:** `forkex` AWS CLI profile (`aws login --profile forkex`, signs in as an IAM user)
- [x] **You:** run the Terraform bootstrap (10 resources applied; state migrated to S3, `terraform plan` shows no changes)
  - S3 state bucket with versioning, encryption and `use_lockfile` locking
  - IAM role GitHub Actions signs in to through OIDC

**Done when:** the repo is on GitHub, the AWS account is secured with budget alerts, and Terraform state lives in S3.

### Security follow-ups (from the first security check, deferred)

- [x] Keep the AWS account ID out of the public repo: move the state bucket name from `backend.tf` into a gitignored `backend.hcl` (`terraform init -backend-config=backend.hcl`). **Do this before migrating bootstrap state to S3.**
- [ ] Accept trivy findings on purpose with `#trivy:ignore` + reason in `state.tf`: AWS-0132 (customer-managed KMS key: cost, no secrets in state) and AWS-0089 (access logging: revisit in Phase 5)
- [ ] Before Phase 2 gives the GitHub role deploy rights: limit its trust to the `main` branch or a `production` environment; never use `pull_request_target`
- [ ] **You:** turn on Dependabot alerts (repo → Settings → Advanced Security)
- [ ] Optional: reword the employer mention in `CLAUDE.md`
- [ ] Before CI runs Terraform: add Linux hashes to `.terraform.lock.hcl` (`terraform providers lock -platform=linux_amd64 -platform=darwin_arm64`)

## Phase 1: Finish the Core site shell 🟡

- [x] Make Core the homepage at `/`
- [x] Remove the Kernel and Signal previews, the theme gallery, and any components no longer used
- [ ] Module page template (Linux, AWS) with a lesson list and "coming soon" states
- [ ] Lesson page template:
  - visual and story layout
  - "Tech word" callouts
  - Back/Next navigation
  - reserved ad slots (sidebar, between sections)
- [ ] Turn the packet journey into the first lesson page (and keep it on the homepage)
- [ ] About, Privacy Policy and Contact pages
- [ ] SEO basics: titles, descriptions, `sitemap.xml`, `robots.txt`, preview images for social links
- [ ] Mobile pass: check every page at phone width
- [x] Static export (`output: "export"`) builds a working `out/` folder

**Done when:** `npm run build` produces a static site where every page works on desktop and mobile.

## Phase 2: Go live on AWS ⬜

- [ ] `infra/modules/static-site`:
  - private S3 bucket with OAC
  - CloudFront
  - ACM certificate in `us-east-1`
  - Route 53 records
  - security headers
- [ ] `infra/envs/prod` uses the module; plan and apply
- [ ] **You:** at GoDaddy, change forkex.in's nameservers to the 4 Route 53 nameservers
- [ ] GitHub Actions deploy on merge to `main`:
  - build
  - sync files to S3
  - clear the CloudFront cache
- [ ] GitHub Actions signs in to AWS through OIDC (no stored access keys)

**Done when:** the site loads at your domain over HTTPS, and merging a PR updates it automatically.

## Phase 3: Harden the CI/CD pipeline ⬜

- [ ] PR checks: lint, type-check, build
- [ ] Terraform checks: `fmt`, `validate`, `tflint`, and an IaC security scan (Trivy or Checkov)
- [ ] `terraform plan` posted as a PR comment
- [ ] Staging environment (`infra/envs/staging`)
- [ ] Manual approval (GitHub environment) before production `terraform apply`
- [ ] Dependabot for npm, GitHub Actions and Terraform providers
- [ ] Lighthouse CI to catch slow pages
- [ ] README: architecture diagram, pipeline badges, cost breakdown
- [ ] "How Forkex is deployed" page on the site, drawn in the packet-journey style

**Done when:** nothing reaches production without passing checks, and infrastructure changes are reviewed as a plan before they apply.

## Phase 4: Content and traffic ⬜

- [ ] **You:** decide the lesson list for Linux, then AWS
- [ ] Write Linux lessons, each with one beginner-friendly visual
- [ ] Write AWS lessons, each with one beginner-friendly visual
- [ ] **You:** set up Google Search Console and submit the sitemap
- [ ] Analytics: GA4, or self-hosted Umami (a bonus DevOps piece)
- [ ] **You:** share each new explainer as a short GIF on LinkedIn, Reddit (r/devops, r/learnprogramming), dev.to and community groups

**Done when:** visitors find the site through search every day, not only through your own posts.

## Phase 5: Monitoring and reliability ⬜

- [ ] CloudWatch dashboard: requests, error rates, cache hit ratio
- [ ] Alarms that email you through SNS on error spikes
- [ ] Uptime check from outside, plus a public `/status` page
- [ ] Postmortem template; write one whenever something breaks

**Done when:** you hear about problems from an alert before a visitor notices.

## Phase 6: Make money ⬜

- [ ] Cookie consent banner (required for visitors from Europe and the UK)
- [ ] `ads.txt`
- [ ] **You:** apply to Google AdSense once both modules have plenty of complete lessons (rule of thumb: 20 or more full pages)
- [ ] **You:** apply to EthicalAds or Carbon Ads, which suit developer audiences
- [ ] Affiliate links: cloud hosting and course referral programs
- [ ] Optional: small paid Meta or Google campaigns to promote the site, only once content keeps visitors around

**Done when:** ads are live in the reserved slots without breaking the design.

## Phase 7: Level up the infrastructure (Stage B) ⬜

Start this only when a feature needs a server (lesson progress, quizzes, a live traffic globe fed from real visitor logs).

- [ ] Package the app with Docker
- [ ] ECS Fargate behind an ALB, all in Terraform (no NAT gateway, no EKS)
- [ ] Blue/green deploys
- [ ] AWS WAF with rate limiting
- [ ] Autoscaling on load
- [ ] Update the README and the "How Forkex is deployed" page

**Done when:** the dynamic feature runs in containers with safe, zero-downtime deploys.

---

## Decisions log

| Decision | Why |
|---|---|
| Core theme | Picked by you from 3 animated previews |
| Beginner-first content | The jargon-heavy version wasn't user friendly |
| Terraform for all infrastructure | Your choice; it's the most asked-for IaC skill in DevOps roles |
| Go live early, before lessons exist | Site age helps search and ad approval; every change after that ships through CI/CD |
| Start static (S3 + CloudFront) | Cheap, fast and fits the site as it is today; containers come in Phase 7 when needed |
| No NAT gateway, no EKS | Too expensive for this project's size |
| AdSense only after real content | An empty or thin site gets rejected |
