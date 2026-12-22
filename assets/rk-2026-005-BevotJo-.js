const e={id:"RK-2026-005",title:"How to Import an Existing Article, Figures, and .bib Files",date:"2026-12-22",tags:["guide","articles","workflow"],type:"report",template:"standard",readTime:"4 min",author:{name:"RKPatel-1996"},excerpt:"Use Import (.ts) to validate and bring in existing TypeScript articles one at a time, load sibling .bib files, and upload referenced figures separately.",content:`<article>

<h2>Importing an Existing <code>.ts</code> Article</h2>
<ol>
  <li>Open the course's <strong>Articles</strong> tab.</li>
  <li>At the bottom of the article list rail, click <strong>Import (.ts)</strong> to open the <strong>Import Article (.ts)</strong> modal.</li>
  <li>Click <strong>Select .ts File</strong> to load a file from disk (or paste source directly into <strong>Article TypeScript Source</strong>).</li>
  <li>Optionally click <strong>Optional .bib File</strong> to attach a matching sibling bibliography in the same import.</li>
  <li>Verify <strong>Target Filename</strong> matches the strict lowercase pattern <code>rk-YYYY-NNN.ts</code>.</li>
  <li>Review the live static AST validation summary (parsed purely in-browser with zero code execution):
    <ul>
      <li><code>id</code>, <code>date</code>, <code>title</code>, <code>type</code>, <code>tags</code>, and parsed <code>bib entries</code> count.</li>
      <li><strong>Image bindings</strong> check — warns with <code>⚠ missing: ./article_images/...</code> for any referenced figure not yet uploaded to this course.</li>
    </ul>
  </li>
  <li>If a file with the same name already exists, check the <strong>Overwrite existing file(s)</strong> confirmation checkbox (previous versions are backed up automatically to <code>.backups/</code>).</li>
  <li>Click <strong>Import Article</strong>.</li>
</ol>

<h2>Importing Figures (Separate Step)</h2>
<p>The <strong>Import (.ts)</strong> modal does <strong>not</strong> copy image files automatically. After importing the <code>.ts</code> file:</p>
<ol>
  <li>Switch to the <strong>Images</strong> tab.</li>
  <li>Click <strong>Upload Image</strong> for each PNG, JPEG, or WebP figure referenced by the article (each file must be <code>24 B–2 MB</code>).</li>
  <li>Make sure the sanitized <strong>Target Filename</strong> matches the exact filename imported in the <code>.ts</code> file (<code>./article_images/&lt;filename&gt;</code>). Check the usage badge switches from <strong>Unused</strong> to <strong>Used in 1</strong>.</li>
</ol>

<h2>Importing a Standalone <code>.bib</code> File</h2>
<p>To add or replace a <code>.bib</code> file for an article that is already in the course, open that article → <strong>Bibliography (.bib)</strong> tab → click <strong>Load .bib File</strong> → verify the parsed entry keys below the editor → click <strong>Save .bib</strong> (or <strong>Create .bib</strong>).</p>

<h2>Current Import Gaps (Manual Workarounds)</h2>
<ul>
  <li><strong>Single-article import only:</strong> There is no batch multi-article import dialog. For bulk migration of many legacy articles, copy the <code>.ts</code>, <code>.bib</code>, and <code>article_images/*</code> files directly into <code>courses/&lt;id&gt;/articles/</code>, then run <strong>Validate</strong> on the <strong>Overview</strong> tab.</li>
  <li><strong>Duplicate ID across different filenames:</strong> The import modal only checks filename collisions. Always run <strong>Validate</strong> after importing so <code>validate.js</code> catches duplicate <code>id</code> values across differently named files.</li>
</ul>

</article>`};export{e as default};
