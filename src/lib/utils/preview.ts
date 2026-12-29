import MarkdownIt from "markdown-it";

// Custom blocks can contain arbitrary HTML. Keep it literal in the desktop webview.
const parser = new MarkdownIt({ html: false });

parser.renderer.rules.link_open = (tokens, index, options, _env, renderer) => {
  tokens[index].attrSet("target", "_blank");
  tokens[index].attrSet("rel", "noopener noreferrer");
  return renderer.renderToken(tokens, index, options);
};

export function renderMarkdown(markdown: string): string {
  return parser.render(markdown);
}
