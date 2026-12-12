# GitHub Pages release runbook

The production URL is [sohaibchine111.github.io/portfolio2chine2sohaib](https://sohaibchine111.github.io/portfolio2chine2sohaib/). The workflow uses Node.js 24.24.0 from `.node-version`, and Vite keeps the base path `/portfolio2chine2sohaib/`.

## Preparation checklist

- Review the complete release diff, including the pending deletion of `public/cv.pdf`. Confirm that `private.local/` is ignored and absent from tracked files.
- Confirm that the release replaces the old push-triggered workflow at `.github/workflows/deploy.yml`. Check for any legacy deployment still running before changing the Pages source.
- Check the clean install, TypeScript, lint, Vitest, production build, audits, browser tests, and generated `dist/404.html`.
- Use only the GitHub Pages workflow for the artifact release. The prior branch-publishing path includes the obsolete CV.

## Prepare the release pull request

Fetch from the official repository and verify that the local `main` matches `origin/main`. Use the release branch for the reviewed changes. If that branch already exists, confirm its intended use before proceeding. Review the staged deletion of the obsolete CV and scan the staged additions for private files and credentials.

```sh
git fetch --no-tags origin
git status --short --branch --untracked-files=all
git rev-list --left-right --count HEAD...origin/main
git switch -c release/portfolio-redesign-2026
git add -u -- public/cv.pdf
git add -- .github/workflows/deploy.yml .node-version CHANGELOG.md DEPLOYMENT.md README.md
git add -- package.json package-lock.json index.html vite.config.ts vitest.config.ts tsconfig.node.json tailwind.config.ts
git add -- public/404.html public/licenses public/preview.png public/sitemap.xml src
git diff --cached --name-status
git diff --cached --check
git commit -m "feat: redesign network engineering portfolio and modernize deployment"
git push -u origin release/portfolio-redesign-2026
```

Open a pull request from `release/portfolio-redesign-2026` into `main` and wait for merge approval. The previous workflow watches pushes to `main`. The replacement workflow uses only manual dispatch.

## After merge approval and separate production approval

Merge the reviewed pull request through GitHub after approval of the release and its merge. Verify that the merge points to the reviewed changes and that the replacement workflow is on `main`.

In the official repository, open **Settings → Pages → Build and deployment → Source**. Record the current setting and, if applicable, the selected branch and folder. Open **Settings → Environments → github-pages** and confirm that `main` is permitted. If available, require a deployment reviewer.

Run the workflow with publishing disabled first. Check the build conclusion, artifact, and verification logs. With separate approval to change the publishing source, return to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. Verify that `main` is still at the reviewed commit. Obtain separate approval for the publishing run.

In the GitHub UI, select **Actions → Build and publish portfolio to GitHub Pages → Run workflow → main**. Leave **Publish to GitHub Pages** unchecked for validation. For the approved release, open **Run workflow** again, choose `main`, and check **Publish to GitHub Pages**. In the GitHub CLI equivalents below, replace each run ID placeholder with the matching run from the preceding list.

```sh
gh workflow run deploy.yml --repo sohaibchine111/portfolio2chine2sohaib --ref main -f publish=false
gh run list --repo sohaibchine111/portfolio2chine2sohaib --workflow deploy.yml --branch main --limit 5
gh run watch VALIDATION_RUN_ID --repo sohaibchine111/portfolio2chine2sohaib --exit-status
gh workflow run deploy.yml --repo sohaibchine111/portfolio2chine2sohaib --ref main -f publish=true
gh run list --repo sohaibchine111/portfolio2chine2sohaib --workflow deploy.yml --branch main --limit 5
gh run watch DEPLOYMENT_RUN_ID --repo sohaibchine111/portfolio2chine2sohaib --exit-status
```

In a browser, verify the homepage, direct section links such as `#projects`, back and forward, and the unknown-path page. These requests should return 200, 404, and 404 respectively. The 404 page should link back to the project root.

```sh
curl -sS -I https://sohaibchine111.github.io/portfolio2chine2sohaib/
curl -sS -I https://sohaibchine111.github.io/portfolio2chine2sohaib/does-not-exist
curl -sS -I https://sohaibchine111.github.io/portfolio2chine2sohaib/cv.pdf
```

Confirm that the old CV URL returns 404 before signing off. This verifies the Pages endpoint. Public Git history and immutable historical URLs can still contain the obsolete PDF.

## Rollback

The deployment preceding this release is the `gh-pages` snapshot at `69341f202341e6bcdfe268fbdfddc92ca1b2e570`. That snapshot contains the obsolete PDF. Keep the Pages source on GitHub Actions. Identify a previously validated, CV-free site revision or prepare a forward fix. Restore only the required site or dependency files in a corrective pull request and preserve the manual workflow and CV deletion. Use the same build-only dispatch, explicit publish approval, and endpoint checks.

Before deploying the corrective commit, repeat the privacy scan and compare the build against the previously approved configuration. After it deploys, verify the homepage, the custom 404, and the 404 response at the obsolete CV URL.
