const e={id:"RK-2026-004",title:"How to Remove an Article Safely",date:"2026-12-22",tags:["guide","articles","safety"],type:"report",template:"standard",readTime:"3 min",author:{name:"RKPatel-1996"},excerpt:"Know what the app can delete reversibly (.bib files and images) versus what must be deleted manually (.ts article modules), and how to clean up safely.",content:`<article>

<h2>What Can Be Deleted Inside the App UI</h2>
<ul>
  <li><strong>Sibling <code>.bib</code> file:</strong> Open the article → <strong>Bibliography (.bib)</strong> tab → click <strong>Delete .bib</strong> → click <strong>Confirm Delete</strong>. The file is moved reversibly to <code>courses/&lt;id&gt;/.backups/&lt;timestamp&gt;_deleted_&lt;filename&gt;</code>.</li>
  <li><strong>Course images:</strong> Open the <strong>Images</strong> tab → click <strong>Delete</strong> on an image card → click <strong>Confirm</strong>. If any <code>.ts</code> article references it, the confirmation box warns which articles use it before moving the image to <code>.backups/</code>.</li>
</ul>

<h2>Important Limitation: No UI Delete Button for <code>.ts</code> Articles</h2>
<p>The current v1.0.0 desktop UI does <strong>not</strong> include a delete button for <code>.ts</code> article files. To remove an article completely, follow this safe manual checklist:</p>
<ol>
  <li>If the article has a sibling <code>.bib</code> file, optionally remove it in the UI via <strong>Delete .bib</strong> (moves it to <code>.backups/</code>).</li>
  <li>Close the article in the editor (or switch to another tab/course) so you don't accidentally save over a deleted file.</li>
  <li>Delete or move <code>courses/&lt;id&gt;/articles/rk-YYYY-NNN.ts</code> (and its <code>.bib</code> if still present) in File Explorer or PowerShell. Moving it into <code>courses/&lt;id&gt;/.backups/</code> keeps it recoverable without committing it to Git.</li>
  <li>Open the <strong>Images</strong> tab, check for cards labeled <strong>Unused</strong>, and delete any orphaned figures you no longer need.</li>
  <li>Open the <strong>Overview</strong> tab and click <strong>Validate</strong> to confirm no broken references remain, then click <strong>Build Site</strong> so <code>dist/</code> regenerates without the removed article.</li>
  <li>In the <strong>Publish</strong> tab, stage the deleted path(s), commit, push <code>main</code>, and re-deploy <code>dist/</code> to <code>gh-pages</code> so the article is removed from the live site.</li>
</ol>

<h2>Tip: Don't Reuse Old IDs Casually</h2>
<p>Deleting an article removes its URL (<code>/articles/RK-YYYY-NNN</code>). If the article was already published and linked elsewhere, prefer updating it or leaving a short note rather than assigning that old ID to an unrelated post.</p>

</article>`};export{e as default};
