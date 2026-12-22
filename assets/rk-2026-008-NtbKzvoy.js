const e={id:"RK-2026-008",title:"Troubleshooting, Backups, and App Maintenance",date:"2026-12-22",tags:["guide","troubleshooting","maintenance"],type:"report",template:"standard",readTime:"5 min",author:{name:"RKPatel-1996"},excerpt:"Quick fixes for SSH aliases, dual-account pre-commit hooks, GitHub Pages 404s, SHA-256 conflicts, reversible .backups/, and rebuilding the Windows app executable.",content:`<article>

<h2>1. Dual-Account SSH &amp; <code>pre-commit</code> Hook Errors</h2>
<ul>
  <li><strong>Push says <code>Permission denied (publickey)</code>:</strong> Confirm the course's <strong>SSH Alias</strong> (e.g., <code>github.com-rkpatel</code>) matches a Host entry in <code>~/.ssh/config</code> and that <code>origin</code> is <code>git@github.com-rkpatel:&lt;owner&gt;/&lt;repo&gt;.git</code>.</li>
  <li><strong>Global <code>pre-commit</code> hook blocks commit:</strong> Your PC's dual-account hook requires a recognized SSH <code>origin</code> (<code>git@github.com-rkpatel:RKPatel-1996/...</code> or <code>git@github.com-shrooms:k-shrooms-rk-bit/...</code>) before committing. Add the intended <code>origin</code> first — do not bypass the hook with <code>--no-verify</code>.</li>
  <li><strong>Note on restricted shells:</strong> Inside Tauri, Rust automatically falls back to <code>GIT_CONFIG_GLOBAL=NUL</code> if global gitconfig access fails while OpenSSH continues reading <code>~/.ssh/config</code>.</li>
</ul>

<h2>2. GitHub Pages Shows <code>404</code> on Refresh or First Visit</h2>
<ul>
  <li><strong>Whole site returns GitHub's default 404 page:</strong> Check GitHub.com → <strong>Settings → Pages</strong> and make sure <strong>Branch</strong> is set to <code>gh-pages</code> / <code>/ (root)</code> (not <code>main</code>, which has no built <code>index.html</code>).</li>
  <li><strong>Refreshed article URL shows HTTP <code>404</code> in DevTools:</strong> On GitHub Pages project sites, the initial HTTP response for a deep link (like <code>/articles/RK-2026-003</code>) is always status <code>404</code> before the included <code>404.html</code> (<code>pathSegmentsToKeep = 1</code>) redirects to <code>/?/articles/RK-2026-003</code> and <code>index.html</code> restores the route. If the page loads normally after redirect, that initial status code is expected.</li>
  <li><strong>App displays <code>404: RECORD_NOT_FOUND</code>:</strong> Article ID lookup is case-sensitive — check that the URL matches <code>RK-YYYY-NNN</code> uppercase.</li>
  <li><strong>Avatar missing on About or Article page:</strong> Confirm <code>assets/avatar.*</code> exists, <code>avatarMode</code> is <code>local</code>, click <strong>Save Profile</strong>, and re-run <strong>Build Site</strong> + <strong>Deploy</strong>.</li>
</ul>

<h2>3. SHA-256 Conflict on Save</h2>
<p>If you edited an article, <code>.bib</code>, <code>profile.json</code>, or <code>video-library.json</code> outside the app while it was open, saving stops safely instead of overwriting external edits. Click the inline <strong>Reload from Disk</strong> button next to the error banner (confirming to discard your unsaved draft) and re-apply your edits.</p>

<h2>4. Working With <code>.backups/</code> (Manual Restore &amp; Cleanup)</h2>
<p>Every overwrite or UI deletion saves a timestamped copy under <code>courses/&lt;id&gt;/.backups/</code> (gitignored):</p>
<ul>
  <li>Overwritten/deleted articles &amp; <code>.bib</code> files: <code>&lt;timestamp_ms&gt;_&lt;name&gt;</code> or <code>&lt;timestamp_ms&gt;_deleted_&lt;name&gt;</code></li>
  <li>Overwritten/deleted images &amp; avatars: <code>&lt;timestamp_ms&gt;_img_&lt;name&gt;</code>, <code>&lt;timestamp_ms&gt;_img_deleted_&lt;name&gt;</code></li>
</ul>
<p>There is <strong>no in-app backup browser yet</strong>. To restore a file, copy the desired backup back to <code>articles/</code> (removing the timestamp prefix) and reload in the app. You can periodically delete old files inside <code>.backups/</code> manually to save disk space.</p>

<h2>5. Rebuilding the Desktop <code>.exe</code> Safely</h2>
<p>Windows locks the running executable. Always <strong>close Lab_Notes Registry first</strong> before running a rebuild inside <code>app/</code>:</p>
<pre><code>npx tsc --noEmit
npm test
npm run build
npx tauri build --no-bundle</code></pre>
<p>If <code>tauri build</code> fails with <code>Access is denied (os error 5)</code>, check Task Manager or PowerShell (<code>Get-Process -Name lab_notes_tauri</code>) to ensure the app is closed. The built binary lands at <code>app\\src-tauri\\target\\release\\lab_notes_tauri.exe</code>.</p>

<h2>6. Keyboard Shortcuts Reference</h2>
<ul>
  <li><code>Ctrl+B</code> — Collapse / expand the left course sidebar.</li>
  <li><code>Ctrl+E</code> — Create a new article (when on the <strong>Articles</strong> tab with no modal open).</li>
  <li><code>Ctrl+S</code> — Save the active editor tab (article, <code>.bib</code>, video library, or profile).</li>
</ul>

<h2>7. Discarding Unstaged Git Changes</h2>
<p>The <strong>Publish</strong> tab does not include a Git discard/restore button. To revert unwanted working-tree edits to a tracked file, run <code>git restore &lt;path&gt;</code> in your terminal inside <code>courses/&lt;id&gt;/</code>, then click <strong>Refresh</strong> in the <strong>Publish</strong> tab.</p>

</article>`};export{e as default};
