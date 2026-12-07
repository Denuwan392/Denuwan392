import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';

const ROOT_DIR = path.resolve(import.meta.dirname, '../..');
const PREVIEW_DIR = path.join(ROOT_DIR, '.preview');

function rewritePictureForTheme(html: string, mode: 'light' | 'dark'): string {
  // Replaces <picture><source ...><img src="./assets/light/..." ...></picture>
  // with a theme-locked <img> so the preview renders GitHub Light and GitHub Dark faithfully.
  return html.replace(
    /<picture>\s*<source[^>]*srcset="([^"]+)"[^>]*>\s*<img([^>]*?)src="([^"]+)"([^>]*)>\s*<\/picture>/g,
    (_match, darkSrc: string, beforeSrc: string, lightSrc: string, afterSrc: string) => {
      const chosen = mode === 'dark' ? darkSrc : lightSrc;
      const rel = chosen.replace(/^\.\//, '../');
      return `<img${beforeSrc}src="${rel}"${afterSrc}>`;
    },
  );
}

function markdownToPreviewHtml(markdown: string, mode: 'light' | 'dark'): string {
  const withoutComment = markdown.replace(/<!--[\s\S]*?-->\n*/g, '');
  const withThemedImgs = rewritePictureForTheme(withoutComment, mode);

  // Convert plain-text Markdown paragraphs and the Markdown table inside <details>
  const lines = withThemedImgs.split('\n');
  const out: string[] = [];
  let inTable = false;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? '';
    const trimmed = line.trim();

    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const cells = trimmed
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());
      if (cells.every((c) => /^:?-+:?$/.test(c))) {
        continue;
      }
      if (!inTable) {
        out.push('<table><thead><tr>');
        for (const cell of cells) {
          out.push(`<th>${formatInlineMarkdown(cell)}</th>`);
        }
        out.push('</tr></thead><tbody>');
        inTable = true;
      } else {
        out.push('<tr>');
        for (const cell of cells) {
          out.push(`<td>${formatInlineMarkdown(cell)}</td>`);
        }
        out.push('</tr>');
      }
      continue;
    } else if (inTable) {
      out.push('</tbody></table>');
      inTable = false;
    }

    if (
      trimmed === '' ||
      trimmed.startsWith('<') ||
      trimmed.startsWith('&nbsp;')
    ) {
      out.push(line);
    } else {
      out.push(`<p>${formatInlineMarkdown(trimmed)}</p>`);
    }
  }
  if (inTable) {
    out.push('</tbody></table>');
  }

  return out.join('\n');
}

function formatInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

export async function generatePreview(): Promise<string> {
  await fs.mkdir(PREVIEW_DIR, { recursive: true });
  const readme = await fs.readFile(path.join(ROOT_DIR, 'README.md'), 'utf8');

  const lightHtml = markdownToPreviewHtml(readme, 'light');
  const darkHtml = markdownToPreviewHtml(readme, 'dark');

  const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GitHub README Preview — Denuwan392</title>
  <style>
    :root {
      --bg: #ffffff;
      --canvas: #f6f8fa;
      --fg: #1f2328;
      --muted: #59636e;
      --border: #d1d9e0;
      --link: #0969da;
    }
    body.dark {
      --bg: #0d1117;
      --canvas: #010409;
      --fg: #e6edf3;
      --muted: #9198a1;
      --border: #3d444d;
      --link: #4493f8;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif;
      background: var(--canvas);
      color: var(--fg);
      line-height: 1.5;
    }
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 10;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      justify-content: space-between;
      padding: 10px 18px;
      border-bottom: 1px solid var(--border);
      background: var(--bg);
      font-size: 13px;
    }
    .toolbar .controls {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }
    .toolbar button {
      border: 1px solid var(--border);
      background: var(--canvas);
      color: var(--fg);
      padding: 5px 10px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 12px;
    }
    .toolbar button.active {
      border-color: #13777c;
      font-weight: 600;
    }
    .viewport-shell {
      margin: 24px auto;
      padding: 0 12px;
      display: flex;
      justify-content: center;
    }
    .github-readme-frame {
      width: 100%;
      max-width: 960px;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 32px;
      overflow-x: hidden;
    }
    .markdown-body {
      font-size: 16px;
      line-height: 1.5;
      word-wrap: break-word;
    }
    .markdown-body img {
      max-width: 100%;
      height: auto;
      vertical-align: middle;
    }
    .markdown-body a {
      color: var(--link);
      text-decoration: none;
    }
    .markdown-body a:hover {
      text-decoration: underline;
    }
    .markdown-body p {
      margin-top: 0;
      margin-bottom: 16px;
    }
    .markdown-body details {
      margin-bottom: 16px;
      padding: 10px 14px;
      border: 1px solid var(--border);
      border-radius: 6px;
    }
    .markdown-body summary {
      cursor: pointer;
    }
    .markdown-body table {
      border-collapse: collapse;
      width: 100%;
      margin-top: 12px;
      font-size: 13px;
    }
    .markdown-body th, .markdown-body td {
      border: 1px solid var(--border);
      padding: 6px 12px;
      text-align: left;
    }
    .theme-pane { display: none; }
    body:not(.dark) .theme-pane.light { display: block; }
    body.dark .theme-pane.dark { display: block; }
    @media (max-width: 520px) {
      .github-readme-frame { padding: 16px; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <div><strong>GitHub README Approximation</strong> — <code>Denuwan392/README.md</code></div>
    <div class="controls">
      <span>Width:</span>
      <button data-w="375px">375px</button>
      <button data-w="480px">480px</button>
      <button data-w="768px">768px</button>
      <button data-w="1024px">1024px</button>
      <button data-w="960px" class="active">Desktop (960px)</button>
      <span>Theme:</span>
      <button id="toggle-theme">Switch to Dark</button>
    </div>
  </div>
  <div class="viewport-shell">
    <main class="github-readme-frame" id="frame">
      <article class="markdown-body">
        <div class="theme-pane light">${lightHtml}</div>
        <div class="theme-pane dark">${darkHtml}</div>
      </article>
    </main>
  </div>
  <script>
    const frame = document.getElementById('frame');
    const toggleBtn = document.getElementById('toggle-theme');
    document.querySelectorAll('[data-w]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-w]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        frame.style.maxWidth = btn.dataset.w;
      });
    });
    toggleBtn.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      toggleBtn.textContent = isDark ? 'Switch to Light' : 'Switch to Dark';
    });
  </script>
</body>
</html>
`;

  const outPath = path.join(PREVIEW_DIR, 'index.html');
  await fs.writeFile(outPath, page, 'utf8');
  return outPath;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const outPath = await generatePreview();
  console.log(`Generated local GitHub README preview at ${outPath}`);

  if (process.argv.includes('--serve')) {
    const server = http.createServer(async (req, res) => {
      const reqUrl = (req.url ?? '/').split('?')[0] ?? '/';
      const target =
        reqUrl === '/' ? path.join(PREVIEW_DIR, 'index.html') : path.join(ROOT_DIR, reqUrl);
      if (!target.startsWith(ROOT_DIR)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      try {
        const data = await fs.readFile(target);
        const ext = path.extname(target);
        const contentType =
          ext === '.svg'
            ? 'image/svg+xml'
            : ext === '.html'
              ? 'text/html; charset=utf-8'
              : 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    server.listen(4173, '127.0.0.1', () => {
      console.log('Preview server listening at http://127.0.0.1:4173');
    });
  }
}
