<script lang="ts">
  import { blocks } from "../stores/blocks";
  import { generateMarkdown } from "../utils/markdown";

  let markdown = $derived(generateMarkdown($blocks));
  let showRaw = $state(false);

  // FIXME: this is pretty hacky, should probably use a real markdown parser
  function renderMarkdown(md: string): string {
    let html = md
      // Headers
      .replace(/^### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^## (.*$)/gm, '<h2>$1</h2>')
      .replace(/^# (.*$)/gm, '<h1>$1</h1>')
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      // Italic
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      // Code
      .replace(/`(.*?)`/g, '<code>$1</code>')
      // Links with images (badges)
      .replace(/\[!\[(.*?)\]\((.*?)\)\]\((.*?)\)/g, '<a href="$3" target="_blank"><img src="$2" alt="$1" /></a>')
      // Images
      .replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" />')
      // Links
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank">$1</a>')
      // Lists
      .replace(/^- (.*$)/gm, '<li>$1</li>')
      // Paragraphs
      .split('\n\n')
      .map(p => {
        if (p.startsWith('<h') || p.startsWith('<li') || p.includes('<img')) return p;
        if (p.trim() === '') return '';
        return `<p>${p}</p>`;
      })
      .join('\n');

    // Wrap consecutive <li> in <ul>
    html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');

    return html;
  }
</script>

<section class="preview">
  <div class="preview-header">
    <h2>Preview</h2>
    <div class="toggle">
      <button class:active={!showRaw} onclick={() => showRaw = false}>Rendered</button>
      <button class:active={showRaw} onclick={() => showRaw = true}>Raw</button>
    </div>
  </div>

  <div class="preview-content">
    {#if $blocks.length === 0}
      <div class="empty-state">
        <p>Preview will appear here</p>
      </div>
    {:else if showRaw}
      <pre class="raw-markdown">{markdown}</pre>
    {:else}
      <div class="rendered-markdown">
        {@html renderMarkdown(markdown)}
      </div>
    {/if}
  </div>
</section>

<style>
  .preview {
    flex: 1;
    display: flex;
    flex-direction: column;
    background: var(--bg-primary);
    min-width: 400px;
  }

  .preview-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border-color);
  }

  .preview-header h2 {
    font-size: 14px;
    font-weight: 600;
  }

  .toggle {
    display: flex;
    background: var(--bg-secondary);
    border-radius: 6px;
    padding: 2px;
  }

  .toggle button {
    padding: 6px 12px;
    border-radius: 4px;
    font-size: 12px;
    color: var(--text-secondary);
    transition: all 0.2s;
  }

  .toggle button.active {
    background: var(--bg-tertiary);
    color: var(--text-primary);
  }

  .preview-content {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
  }

  .empty-state {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 200px;
    color: var(--text-secondary);
  }

  .raw-markdown {
    font-family: "SF Mono", "Fira Code", monospace;
    font-size: 13px;
    line-height: 1.6;
    white-space: pre-wrap;
    word-break: break-word;
    color: var(--text-secondary);
  }

  .rendered-markdown {
    color: var(--text-primary);
    line-height: 1.6;
  }

  .rendered-markdown :global(h1) {
    font-size: 28px;
    font-weight: 600;
    margin-bottom: 16px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--border-color);
  }

  .rendered-markdown :global(h2) {
    font-size: 22px;
    font-weight: 600;
    margin-top: 24px;
    margin-bottom: 12px;
  }

  .rendered-markdown :global(h3) {
    font-size: 18px;
    font-weight: 500;
    margin-bottom: 8px;
    color: var(--text-secondary);
  }

  .rendered-markdown :global(p) {
    margin-bottom: 12px;
  }

  .rendered-markdown :global(ul) {
    margin-bottom: 12px;
    padding-left: 24px;
  }

  .rendered-markdown :global(li) {
    margin-bottom: 4px;
  }

  .rendered-markdown :global(img) {
    max-width: 100%;
    height: auto;
    margin: 4px 2px;
    border-radius: 4px;
  }

  .rendered-markdown :global(a) {
    color: var(--accent);
    text-decoration: none;
  }

  .rendered-markdown :global(a:hover) {
    text-decoration: underline;
  }

  .rendered-markdown :global(code) {
    background: var(--bg-tertiary);
    padding: 2px 6px;
    border-radius: 4px;
    font-family: "SF Mono", "Fira Code", monospace;
    font-size: 0.9em;
  }
</style>
