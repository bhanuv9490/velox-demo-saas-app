# Demo SaaS app (Velox sample)

A tiny Vite + React UI you can **fork**, connect to Velox, and use to practice **GitHub PR workflows** and **AI-generated suite steps** from pull request context.

## What’s in the box

- **Tabs**: Dashboard, Projects, Billing (with an “Upgrade” button), Settings — useful anchors for manual or AI-written E2E steps.
- **`velox.yaml`** at the repo root — Velox reads this on PR events to decide branches, which **named suites** to run, and comment settings.

## Run locally

```bash
git clone https://github.com/bhanuv9490/velox-demo-saas-app.git
cd velox-demo-saas-app
pnpm install   # or npm install / yarn
pnpm dev
```

Open [http://localhost:5174](http://localhost:5174).

## Connect to Velox (Git demo)

1. **Fork** this repository (or use it as-is if you own the repo).
2. In the Velox app, **create a project** and point it at your repo URL.
3. **Install the Velox GitHub App** for your org/user when prompted.
4. Ensure **`velox.yaml`** stays at the **repository root** (this example already includes it).
5. In Velox, create a **test suite** named exactly **`Demo Regression`** (or edit the `suites` list in `velox.yaml` to match your suite names).
6. Push a branch, open a **pull request** — Velox can trigger runs from the webhook (subject to your Velox project + GitHub setup).

## Generate steps from a PR (AI)

After a PR is open:

1. In the Velox app, open your **suite** (e.g. Demo Regression).
2. Open **Generate with AI**.
3. Choose template **Pull request (paste from GitHub)**.
4. Paste as much context as you have: **title**, **description**, **file list**, **commit messages**, **branch names**, **labels**, and optionally a **unified diff** (`git diff` or GitHub’s patch view). The model uses all of it to infer UI impact and regression risk.
5. Turn on **Include current suite steps** when you want **updates** to existing steps and **removals** for obsolete ones (not only new steps).
6. Add your **staging or preview URL** in **Target URL** if the flow should hit a deployed build.
7. Generate, review drafts, then **Apply to suite** — you can still edit, reorder, or delete steps in the suite view.

Velox does not automatically pull GitHub data into the dialog yet; copy/paste from the PR and commits is the supported path. That keeps **all tests** in one place: suite steps are the source of truth until you accept AI proposals.

## Customize

- Change **`suites`** in `velox.yaml` to match suite names you create in Velox.
- Adjust **`on.pull_request.branches`** if you only want `main`, feature branches, etc.
