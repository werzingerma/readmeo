<script lang="ts">
  import { blocks, type BlockType } from "../stores/blocks";

  const blockTypes: Array<{ type: BlockType; label: string; icon: string }> = [
    { type: "header", label: "Header", icon: "👋" },
    { type: "about", label: "About Me", icon: "👤" },
    { type: "skills", label: "Tech Stack", icon: "🛠️" },
    { type: "stats", label: "GitHub Stats", icon: "📊" },
    { type: "social", label: "Social Links", icon: "🔗" },
    { type: "projects", label: "Projects", icon: "📁" },
    { type: "custom", label: "Custom", icon: "✏️" },
  ];

  function addBlock(type: BlockType) {
    blocks.addBlock(type);
  }
</script>

<aside class="sidebar">
  <h2 class="sidebar-title">Blocks</h2>
  <p class="sidebar-hint">Click to add a block</p>

  <div class="block-list">
    {#each blockTypes as { type, label, icon }}
      <button class="block-button" onclick={() => addBlock(type)}>
        <span class="block-icon">{icon}</span>
        <span class="block-label">{label}</span>
        <span class="block-add">+</span>
      </button>
    {/each}
  </div>
</aside>

<style>
  .sidebar {
    width: 200px;
    min-width: 200px;
    background: var(--bg-secondary);
    border-right: 1px solid var(--border-color);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .sidebar-title {
    font-size: 14px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: var(--text-secondary);
  }

  .sidebar-hint {
    font-size: 12px;
    color: var(--text-secondary);
    margin-bottom: 8px;
  }

  .block-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .block-button {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 6px;
    transition: all 0.2s;
    text-align: left;
  }

  .block-button:hover {
    background: var(--bg-tertiary);
  }

  .block-icon {
    font-size: 16px;
  }

  .block-label {
    flex: 1;
    font-size: 13px;
  }

  .block-add {
    opacity: 0;
    font-size: 18px;
    color: var(--accent);
    transition: opacity 0.2s;
  }

  .block-button:hover .block-add {
    opacity: 1;
  }
</style>
