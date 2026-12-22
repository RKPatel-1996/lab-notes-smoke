const e={id:"RK-2026-003",title:"How to Add and Edit an Article",date:"2026-12-22",tags:["guide","articles","workflow"],type:"report",template:"standard",readTime:"6 min",author:{name:"RKPatel-1996"},excerpt:"Create sequential RK-YYYY-NNN articles, edit Metadata, HTML Content, Raw TS, and sibling .bib files safely, insert figures, render LaTeX math, and use the live preview.",content:`<article>

<h2>Create a New Article</h2>
<ol>
  <li>Open your course and click the <strong>Articles</strong> tab.</li>
  <li>Click <strong>New</strong> in the article list header (or press <code>Ctrl+E</code> while on the <strong>Articles</strong> tab with no modal open).</li>
  <li>The app automatically picks the next sequential ID and filename for the current year (for example, <code>RK-2026-009</code> → <code>rk-2026-009.ts</code>).</li>
  <li>Enter a <strong>Title</strong> and click <strong>Create Article</strong>. The generated module sets <code>content</code> as a multi-line backtick template literal so pressing Enter inside HTML never breaks parsing.</li>
</ol>
<p>Use the <strong>FILTER...</strong> input in the article list to search by filename or SHA-256 prefix, and click <strong>Hide</strong> (or the expand icon) to collapse the article list for extra horizontal space.</p>

<h2>Editor Tabs &amp; Save Locks</h2>
<p>Inside an open article you have four sub-tabs:</p>
<ul>
  <li><strong>Metadata</strong> — structured fields for <code>title</code>, <code>date</code> (<code>YYYY-MM-DD</code>), <code>tags</code> (JSON array of strings), <code>readTime</code>, and <code>excerpt</code>. Shows any preserved image import bindings below the form.</li>
  <li><strong>HTML Content</strong> — edit plain HTML without outer backticks. Backslashes and backticks are escaped automatically on save/preview, and <code>\${var}</code> image bindings are preserved.</li>
  <li><strong>Raw TS</strong> — direct TypeScript module editor for advanced edits (or fallback if an unusual module cannot be parsed structurally).</li>
  <li><strong>Bibliography (.bib)</strong> — edits the matching sibling file (for example, <code>rk-2026-003.bib</code>). Saving or creating a <code>.bib</code> is completely independent and never overwrites unsaved article edits.</li>
</ul>
<p><strong>Tab lock rule:</strong> Editing <strong>Metadata</strong> / <strong>HTML Content</strong> (or inserting a figure) disables <strong>Raw TS</strong> until you click <strong>Save</strong> or <strong>Discard</strong>. Editing <strong>Raw TS</strong> disables <strong>Metadata</strong> and <strong>HTML Content</strong> until you save or discard. Hover over any dimmed tab for a tooltip explaining why it is locked.</p>

<h2>Inserting Figures</h2>
<ol>
  <li>First upload PNG, JPEG, or WebP files in the <strong>Images</strong> tab (max <code>2 MB</code> each).</li>
  <li>Open the <strong>HTML Content</strong> tab and click <strong>Insert Figure</strong>.</li>
  <li>Select an image from the centered <strong>Insert Course Figure</strong> modal. The editor inserts the <code>import</code> line near the top of the <code>.ts</code> file (or reuses the existing binding if already imported) and appends a <code>&lt;figure class="science-figure" data-id="fig-..."&gt;</code> block referencing <code>\${var}</code>.</li>
  <li>Remember to click <strong>Save</strong> (or press <code>Ctrl+S</code>) to write both the import and markup to disk.</li>
</ol>

<h2>LaTeX Math &amp; Citations Example</h2>
<p>In the <strong>HTML Content</strong> tab, write normal single-backslash LaTeX — the CMS escapes it to double backslashes inside the stored template literal automatically. For example, inline math renders like \\(\\beta = 0.05\\) and display math renders like:</p>
<p>$$\\frac{1}{2} + E = mc^2$$</p>
<p>For references, open the <strong>Bibliography (.bib)</strong> tab, click <strong>Create .bib</strong> (or <strong>Load .bib File</strong>), add BibTeX entries, and cite them inline with <code>@citationKey</code>. For example, standard LaTeX document preparation conventions are described in @lamport1994, whose matching entry lives in <code>rk-2026-003.bib</code>.</p>
<pre><code>@book{lamport1994,
  author    = {Lamport, Leslie},
  title     = {LaTeX: A Document Preparation System},
  publisher = {Addison-Wesley},
  year      = {1994},
  edition   = {2nd}
}</code></pre>

<h2>Preview Controls &amp; Layouts</h2>
<ul>
  <li>Switch layout with the <strong>Edit | Split | Preview</strong> toggle in the article toolbar.</li>
  <li>In Split or Preview mode, the preview auto-refreshes after edits (debounced <code>350 ms</code>) or click <strong>Refresh</strong> manually.</li>
  <li>The compact single-row Preview toolbar controls: Light Paper / Dark toggle (Sun/Moon icon), reading preset (<code>Original</code>, <code>Comfort</code>, <code>Focus</code>, <code>Accessible</code>), font size (<code>S</code> / <code>M</code> / <code>L</code>), width (<code>Narrow</code> / <code>Standard</code> / <code>Wide</code>), and Full preview expand/collapse.</li>
  <li>Preview renders strictly with safe DOM APIs (zero <code>innerHTML</code>) and caches loaded images until images change.</li>
</ul>

<h2>Saving, Discarding &amp; Conflict Protection</h2>
<ul>
  <li>Press <code>Ctrl+S</code> to save the active tab (<strong>Save</strong> for the article, <strong>Save .bib</strong> / <strong>Create .bib</strong> for bibliography).</li>
  <li>Every overwrite writes atomically using a SHA-256 lock and saves the previous version in <code>courses/&lt;id&gt;/.backups/</code>.</li>
  <li>If a file was edited externally on disk, saving fails safely with a SHA-256 conflict banner and displays an inline <strong>Reload from Disk</strong> button.</li>
  <li>Unsaved changes show <code>article unsaved</code> / <code>.bib unsaved</code> badges, amber dots on the main tab bar, and trigger confirmation prompts when switching articles, tabs, courses, or closing the app window.</li>
</ul>

</article>`};export{e as default};
