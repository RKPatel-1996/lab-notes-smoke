const e={id:"RK-2026-002",title:"How to Remove (Deregister) a Course Repo",date:"2026-12-22",tags:["guide","repos","safety"],type:"report",template:"standard",readTime:"3 min",author:{name:"RKPatel-1996"},excerpt:"Safely hide a course from the desktop app using Deregister without losing local files, and know what requires manual deletion on disk or GitHub.",content:`<article>

<h2>What Deregister Does (and Does Not Do)</h2>
<p>The app never hard-deletes course repositories from your computer. Removing a course inside the UI only <strong>deregisters</strong> it from <code>courses/registry.json</code>.</p>
<ul>
  <li><strong>Removed:</strong> The course's entry in <code>courses/registry.json</code> (it disappears from the sidebar).</li>
  <li><strong>Kept on disk:</strong> <code>courses/&lt;id&gt;/</code>, including <code>articles/</code>, <code>assets/</code>, <code>profile.json</code>, <code>video-library.json</code>, <code>site.config.json</code>, <code>.backups/</code>, <code>dist/</code>, and <code>.git/</code>.</li>
  <li><strong>Untouched on GitHub:</strong> Your remote repository and live GitHub Pages branch are not changed.</li>
</ul>

<h2>Step-by-Step: Deregister a Course</h2>
<ol>
  <li>Select the course in the left sidebar and make sure you are on the <strong>Overview</strong> tab.</li>
  <li>Save or discard any unsaved edits first (the app also prompts before leaving dirty tabs).</li>
  <li>Click <strong>Deregister</strong> in the top-right action bar.</li>
  <li>Read the confirmation banner: <em>"Remove &lt;id&gt; from courses/registry.json? Files on disk stay intact."</em></li>
  <li>Click <strong>Confirm</strong> (or <strong>Cancel</strong> to abort).</li>
</ol>

<h2>Tip: Archive Instead of Removing</h2>
<p>If you only want to mark a course as paused or completed while keeping it visible for reference, click <strong>Edit</strong> on the <strong>Overview</strong> tab and change <strong>Status</strong> from <code>active</code> to <code>archived</code>, then click <strong>Save Changes</strong>.</p>

<h2>If You Actually Want Permanent Removal (Manual)</h2>
<p>Because the UI cannot delete folders or remote repos, permanent cleanup is intentionally manual:</p>
<ol>
  <li>Deregister the course in the app first (and close the app if you want to avoid stale file handles).</li>
  <li>Delete <code>courses/&lt;id&gt;/</code> in File Explorer or PowerShell only after verifying your work is pushed or backed up elsewhere.</li>
  <li>To remove the live site or remote repo, delete the repository (or disable GitHub Pages) directly on GitHub.com under repository <strong>Settings</strong>.</li>
</ol>

<h2>Re-Adding a Deregistered Course</h2>
<p>Because <strong>Register Course</strong> rejects any <code>courses/&lt;id&gt;/</code> directory that already exists on disk, bringing a deregistered course back requires either manually restoring its entry in <code>courses/registry.json</code> or registering a fresh Course ID and copying the files over.</p>

</article>`};export{e as default};
