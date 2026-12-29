<script lang="ts">
  import type { Block } from "../stores/blocks";
  import BlockEditor from "./BlockEditor.svelte";

  interface Props {
    block: Block;
    isSelected: boolean;
    onSelect: () => void;
    onRemove: () => void;
  }

  let { block, isSelected, onSelect, onRemove }: Props = $props();

  const blockIcons: Record<string, string> = {
    header: "👋",
    about: "👤",
    skills: "🛠️",
    stats: "📊",
    social: "🔗",
    projects: "📁",
    custom: "✏️",
  };

  const blockLabels: Record<string, string> = {
    header: "Header",
    about: "About Me",
    skills: "Tech Stack",
    stats: "GitHub Stats",
    social: "Social Links",
    projects: "Projects",
    custom: "Custom",
  };

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect();
    }
  }
</script>

<div class={["block-card", { selected: isSelected }]}>
  <div
    class="block-header"
    role="button"
    tabindex="0"
    onclick={onSelect}
    onkeydown={handleKeydown}
  >
    <span class="drag-handle">⋮⋮</span>
    <span class="block-icon">{blockIcons[block.type]}</span>
    <span class="block-title">{blockLabels[block.type]}</span>
  </div>
  <button class="remove-btn" onclick={onRemove} aria-label="Remove block">×</button>

  {#if isSelected}
    <div class="block-content">
      <BlockEditor {block} />
    </div>
  {/if}
</div>

<style>
  .block-card {
    background: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    overflow: hidden;
    transition: all 0.2s;
    position: relative;
  }

  .block-card:hover {
    border-color: var(--text-secondary);
  }

  .block-card.selected {
    border-color: var(--accent);
  }

  .block-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    padding-right: 40px;
    cursor: pointer;
    user-select: none;
  }

  .block-header:focus {
    outline: none;
    background: var(--bg-tertiary);
  }

  .drag-handle {
    cursor: grab;
    color: var(--text-secondary);
    font-size: 12px;
    letter-spacing: -2px;
  }

  .block-icon {
    font-size: 14px;
  }

  .block-title {
    flex: 1;
    font-size: 13px;
    font-weight: 500;
  }

  .remove-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 24px;
    height: 24px;
    border-radius: 4px;
    font-size: 18px;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
  }

  .remove-btn:hover {
    background: var(--danger);
    color: white;
  }

  .block-content {
    padding: 0 14px 14px;
    border-top: 1px solid var(--border-color);
  }
</style>
