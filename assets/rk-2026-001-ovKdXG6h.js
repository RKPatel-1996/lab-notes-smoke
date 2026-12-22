const e={id:"RK-2026-001",title:"How to Add and Initialize a New Course Repo",date:"2026-12-22",tags:["guide","repos","workflow"],type:"report",template:"standard",readTime:"5 min",author:{name:"RKPatel-1996"},excerpt:"Create a new GitHub Pages course repository in the desktop CMS, verify derived URLs, initialize local Git safely, and understand the manual workaround for existing folders.",content:`<article>

<h2>Overview</h2>
<p>Each course in <strong>Lab_Notes Registry</strong> is an isolated pure-content folder under <code>courses/&lt;id&gt;/</code>. The shared reader engine stays inside <code>site-template/</code>, so every course repo only stores its configuration, articles, bibliography files, images, and optional profile/video data.</p>

<h2>Prerequisites</h2>
<ul>
  <li>An empty repository created on GitHub (for example, <code>RKPatel-1996/notes_microbiology</code>).</li>
  <li>Your SSH alias configured in <code>~/.ssh/config</code> (the form defaults to <code>github.com-rkpatel</code>).</li>
  <li>Health checks green in the left sidebar: <code>node:24.x</code>, <code>git:ok</code>, and <code>tpl:ok</code>.</li>
</ul>

<h2>Step 1: Register the Course in the App</h2>
<ol>
  <li>Click <strong>New</strong> in the left sidebar (or <strong>New Course</strong> when the sidebar is collapsed with <code>Ctrl+B</code>, or <strong>+ Register First Course</strong> on an empty workspace).</li>
  <li>Fill out the <strong>Register New Course</strong> form:
    <ul>
      <li><strong>Display Label</strong> — friendly name shown in the sidebar (auto-generates <strong>Course ID</strong> until you edit it).</li>
      <li><strong>Course ID</strong> — 1–64 lowercase chars, digits, and internal hyphens only (locked after creation).</li>
      <li><strong>Site Title</strong> and <strong>Course Label (site.config)</strong> — injected into the built site title and metadata.</li>
      <li><strong>Description</strong> — short summary shown on the Overview header.</li>
      <li><strong>GitHub Owner</strong>, <strong>GitHub Repository</strong>, <strong>SSH Alias</strong> — defaults are <code>RKPatel-1996</code> and <code>github.com-rkpatel</code>.</li>
      <li><strong>Source Branch</strong> (default <code>main</code>) and <strong>Deploy Branch</strong> (default <code>gh-pages</code>).</li>
      <li><strong>Git Author Name</strong> and <strong>Git Author Email</strong> — required for local commits and dual-account hooks.</li>
    </ul>
  </li>
  <li>Check the <strong>Derived Values Preview</strong> card before submitting:
    <ul>
      <li><code>origin</code>: <code>git@&lt;ssh-alias&gt;:&lt;owner&gt;/&lt;repository&gt;.git</code></li>
      <li><code>basePath</code>: <code>/&lt;repository&gt;/</code></li>
      <li><code>liveUrl</code>: <code>https://&lt;owner&gt;.github.io/&lt;repository&gt;/</code></li>
    </ul>
  </li>
  <li>Click <strong>Register Course</strong>. The app atomically updates <code>courses/registry.json</code>, scaffolds <code>courses/&lt;id&gt;/{articles,assets,.backups}</code>, and writes <code>courses/&lt;id&gt;/site.config.json</code>.</li>
</ol>

<h2>Step 2: Initialize Local Git</h2>
<ol>
  <li>Open the new course's <strong>Publish</strong> tab.</li>
  <li>Click <strong>Initialize Git Repo</strong>. The app creates:
    <ul>
      <li><code>.gitignore</code> ignoring <code>dist/</code>, <code>.backups/</code>, <code>*.log</code>, <code>.DS_Store</code>, and <code>Thumbs.db</code></li>
      <li>Local Git repository initialized on your configured source branch (<code>main</code>)</li>
      <li>Local <code>user.name</code> and <code>user.email</code> matching the course config</li>
      <li>Remote <code>origin</code> set to the exact SSH origin shown in <strong>Derived Values Preview</strong></li>
    </ul>
  </li>
</ol>

<h2>Editing Course Metadata Later</h2>
<p>From the course's <strong>Overview</strong> tab, click <strong>Edit</strong> to open <strong>Edit Course // &lt;id&gt;</strong>. You can update the label, title, description, <strong>Status</strong> (<code>active</code> or <code>archived</code>), GitHub repository details, SSH alias, branches, and author fields. Saving updates both <code>courses/registry.json</code> and <code>site.config.json</code> atomically. <strong>Course ID</strong> stays locked.</p>

<h2>Important Limitation: Registering an Existing Folder</h2>
<p>There is currently <strong>no UI importer for an existing local course folder</strong>. Clicking <strong>Register Course</strong> intentionally fails with <em>"Course directory already exists on disk"</em> if <code>courses/&lt;id&gt;/</code> is already present.</p>
<p>If you previously deregistered a folder or cloned one manually, pick one of these manual approaches:</p>
<ul>
  <li><strong>Re-register in place (manual):</strong> Add the matching entry back to <code>courses/registry.json</code> (keep <code>schemaVersion: 1</code>) and ensure <code>courses/&lt;id&gt;/site.config.json</code> matches, then restart the app.</li>
  <li><strong>Start fresh via UI:</strong> Register a new Course ID in the app, then copy your existing <code>articles/</code>, <code>assets/</code>, <code>profile.json</code>, and <code>video-library.json</code> into the new folder.</li>
</ul>

</article>`};export{e as default};
