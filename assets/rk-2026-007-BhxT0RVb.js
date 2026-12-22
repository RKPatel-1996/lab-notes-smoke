const e={id:"RK-2026-007",title:"Validating, Building, Staging, and Deploying to GitHub Pages",date:"2026-12-22",tags:["guide","publishing","workflow"],type:"report",template:"standard",readTime:"5 min",author:{name:"RKPatel-1996"},excerpt:"Run decoupled course validation and builds, filter and bulk-stage changes in the Publish tab, commit and push main, and deploy dist/ safely to gh-pages.",content:`<article>

<h2>Step 1: Validate &amp; Build</h2>
<p>From the course's <strong>Overview</strong> tab (or <strong>Build Site</strong> inside <strong>Publish</strong>):</p>
<ol>
  <li>Click <strong>Validate</strong> to run <code>site-template/scripts/build-course.js --check-only</code>. It checks <code>site.config.json</code>, runs <code>validate.js</code> (metadata, duplicate IDs, duplicate <code>science-figure</code>/<code>science-table</code> <code>data-id</code>s, date format), generates the manifest/sitemap/robots, and runs <code>tsc --noEmit</code>.</li>
  <li>Click <strong>Build Site</strong> to produce the full static site in <code>courses/&lt;id&gt;/dist/</code> (including hashed figures, local KaTeX assets, <code>404.html</code>, and <code>profile-avatar.*</code> if configured). Staged files inside <code>site-template/</code> are always cleaned up automatically after the build.</li>
</ol>

<h2>Step 2: Filter, Select &amp; Stage in <code>Publish</code></h2>
<p>The <strong>Working Tree</strong> panel in the <strong>Publish</strong> tab supports fast bulk staging for courses with many articles or images:</p>
<ul>
  <li><strong>Quick filter pills:</strong> <code>All (N)</code>, <code>Unstaged (U)</code>, and <code>Staged (S)</code>. Partially staged (<code>MM</code>) files appear under both <strong>Unstaged</strong> and <strong>Staged</strong>.</li>
  <li><strong>Visible-only selection:</strong> Use the header checkbox, <strong>Select all</strong>, or <strong>Clear</strong> (alongside the live <code>N selected</code> counter). These operate strictly on eligible rows visible under the active filter.</li>
  <li><strong>Shift+click range selection:</strong> Click one checkbox, hold <code>Shift</code>, and click another checkbox in the visible list to toggle the entire range.</li>
  <li><strong>Action buttons:</strong> <strong>Stage Selected</strong> / <strong>Unstage Selected</strong> act on checked visible paths; <strong>Stage All</strong> / <strong>Unstage All</strong> act on all eligible unstaged/staged paths across the repo.</li>
  <li><strong>Diff viewer:</strong> Click any filename to inspect its diff (truncated at <code>200 KB</code>) and toggle <strong>Switch to staged / unstaged</strong>.</li>
  <li>Paths inside <code>.git/</code>, <code>.backups/</code>, and <code>dist/</code> are marked <code>excluded</code> and cannot be staged or committed.</li>
  <li>After staging, unstaging, refreshing, or committing, selection automatically drops paths that disappeared or changed Git state so stale checkboxes never linger.</li>
</ul>

<h2>Step 3: Commit &amp; Push Source (<code>main</code>)</h2>
<ol>
  <li>Enter a commit message (up to 500 characters) and click <strong>Commit Staged</strong>.</li>
  <li>Click <strong>Push main</strong> (or your configured source branch). Push fails closed if the repo is not initialized, the active branch does not match, or <code>origin</code> does not match the course's expected SSH origin. No <code>--force</code> push is used on the source branch.</li>
</ol>

<h2>Step 4: Deploy <code>dist/</code> to <code>gh-pages</code></h2>
<ol>
  <li>In the <strong>GitHub Pages Deployment</strong> card, click <strong>Deploy dist/ to gh-pages</strong>.</li>
  <li>Review the confirmation box showing <code>origin</code>, <code>branch</code>, and <code>liveUrl</code>.</li>
  <li>Click <strong>Confirm Deploy</strong>. The Rust backend copies regular files from <code>courses/&lt;id&gt;/dist/</code> plus an empty <code>.nojekyll</code> into an isolated temporary repo, sets local author identity and <code>origin</code>, commits, and force-pushes only to the configured deploy branch (never <code>main</code>, <code>master</code>, or the source branch). Your local course repo stays cleanly on <code>main</code>.</li>
</ol>

<h2>One-Time GitHub Settings Check (Manual)</h2>
<p>The app cannot inspect or change GitHub repository settings. After the first deploy, open your repo on GitHub.com → <strong>Settings → Pages</strong> and confirm:</p>
<ul>
  <li><strong>Source:</strong> Deploy from a branch</li>
  <li><strong>Branch:</strong> <code>gh-pages</code> / <code>/ (root)</code></li>
</ul>
<p>Allow 1–2 minutes for GitHub's Pages build to finish before loading <code>liveUrl</code>.</p>

</article>`};export{e as default};
