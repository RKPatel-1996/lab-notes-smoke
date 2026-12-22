const e={id:"RK-2026-006",title:"Managing Images, Videos, and Your Author Profile",date:"2026-12-22",tags:["guide","media","workflow"],type:"report",template:"standard",readTime:"5 min",author:{name:"RKPatel-1996"},excerpt:"Manage course figures in Images, fetch YouTube metadata safely in Videos, and configure per-course author details and avatars in Profile.",content:`<article>

<h2>Course Images (<code>Images</code> Tab)</h2>
<p>Figures are stored inside <code>courses/&lt;id&gt;/articles/article_images/</code> and validated on both upload and read:</p>
<ul>
  <li><strong>Allowed formats &amp; limits:</strong> PNG, JPEG, and WebP only, verified by magic bytes, between <code>24 B</code> and <code>2 MB</code> each.</li>
  <li><strong>Filename rules:</strong> Letters, digits, underscores, and hyphens only (<code>^[A-Za-z0-9_-]+\\.(png|jpg|jpeg|webp)$</code>). Symlinks and reparse points are rejected.</li>
  <li><strong>Upload flow:</strong> Click <strong>Upload Image</strong>, adjust <strong>Target Filename</strong> if needed, and click <strong>Save Image</strong>. Overwriting an existing filename requires a second click on <strong>Confirm Overwrite (backup old)</strong> and preserves the previous image in <code>.backups/</code>.</li>
  <li><strong>Card actions:</strong>
    <ul>
      <li>Usage badge shows <strong>Used in N</strong> (strictly matching <code>./article_images/&lt;filename&gt;</code>) or <strong>Unused</strong>.</li>
      <li><strong>Import</strong> copies the ready-to-paste ES import line; <strong>Figure</strong> copies the matching <code>&lt;figure class="science-figure"&gt;</code> snippet. (Inside an article, the <strong>Insert Figure</strong> button is usually faster.)</li>
      <li><strong>Delete</strong> moves the image reversibly to <code>.backups/</code> and warns if any article references it.</li>
    </ul>
  </li>
</ul>

<h2>Video Library (<code>Videos</code> Tab)</h2>
<p>Stores curated video entries per course in <code>courses/&lt;id&gt;/video-library.json</code> (atomic SHA-256-locked writes, <code>Ctrl+S</code> supported):</p>
<ul>
  <li><strong>Copy from another course:</strong> Pick a course from <strong>Copy from course...</strong> in the toolbar to reuse its library as a starting draft.</li>
  <li><strong>Featured Video &amp; Curated List:</strong> Paste a YouTube URL (<code>watch?v=</code>, <code>youtu.be/</code>, <code>/embed/</code>, <code>/shorts/</code>) or an 11-character video ID.</li>
  <li><strong>Metadata auto-fetch:</strong> Click <strong>Fetch</strong> to retrieve title, channel name, and thumbnail via the Rust backend (<code>youtube.com/oembed</code>, <code>i.ytimg.com</code>) with strict ID validation, 8 s global / 5 s connect timeouts, zero redirects, and 64 KB JSON / 512 KB JPEG caps. The desktop WebView itself never connects to YouTube.</li>
  <li><strong>Draft vs Save:</strong> Click <strong>Save Featured to Draft</strong> / <strong>Apply to Draft</strong> inside the form, then click <strong>Save Library</strong> (or <strong>Create video-library.json</strong>) to persist changes to disk.</li>
</ul>

<h2>Author Profile (<code>Profile</code> Tab)</h2>
<p>Stores per-course profile data in <code>courses/&lt;id&gt;/profile.json</code> and optional local avatar in <code>courses/&lt;id&gt;/assets/avatar.*</code>:</p>
<ul>
  <li><strong>Identity &amp; Bio:</strong> Display name, role, affiliation, location, headline, page title, media subtitle, bio paragraphs, education, experience, and skills.</li>
  <li><strong>Avatar modes:</strong>
    <ul>
      <li><code>None</code> — renders the clean user icon fallback.</li>
      <li><code>Local</code> — upload a PNG/JPEG/WebP avatar (max <code>2 MB</code>) via <strong>Upload Avatar</strong> / <strong>Replace Avatar</strong>. Remember to click <strong>Save Profile</strong> afterward so <code>avatarMode</code> persists in <code>profile.json</code>.</li>
      <li><code>Url</code> — validated <code>http://</code> or <code>https://</code> image URL (not fetched inside the desktop app due to strict CSP).</li>
    </ul>
  </li>
  <li><strong>Links &amp; ORCID:</strong> Email, GitHub, Google Scholar, ResearchGate, Website, YouTube, extra custom links, and optional ORCID ID (format <code>0000-0000-0000-0000</code>). Check <strong>Show live ORCID publications on the built About page</strong> to fetch publications on the published site.</li>
  <li><strong>Copying profiles across courses:</strong> <strong>Copy from course...</strong> copies <code>profile.json</code> fields into your draft (unsaved), but does <strong>not</strong> copy local <code>assets/avatar.*</code> files — upload the avatar separately or switch to URL/None.</li>
</ul>

</article>`};export{e as default};
