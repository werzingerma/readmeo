import { isTauri } from "@tauri-apps/api/core";
import { save } from "@tauri-apps/plugin-dialog";
import { writeTextFile } from "@tauri-apps/plugin-fs";

const filename = "README.md";

export async function exportMarkdown(markdown: string): Promise<string> {
  if (isTauri()) {
    const path = await save({
      defaultPath: filename,
      filters: [{ name: "Markdown", extensions: ["md"] }],
    });
    if (!path) return "";

    await writeTextFile(path, markdown);
    return "Markdown saved.";
  }

  const link = document.createElement("a");
  link.download = filename;
  link.href = URL.createObjectURL(new Blob([markdown], { type: "text/markdown;charset=utf-8" }));
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  return "Download started.";
}
