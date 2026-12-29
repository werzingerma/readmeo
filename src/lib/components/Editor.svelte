<script lang="ts">
  import { blocks, selectedBlockId } from "../stores/blocks";
  import BlockCard from "./BlockCard.svelte";

  // TODO: maybe use a proper dnd library, this is kinda janky on touch
  let draggedIndex = $state<number | null>(null);
  let dragOverIndex = $state<number | null>(null);

  function handleDragStart(index: number) {
    draggedIndex = index;
  }

  function handleDragOver(e: DragEvent, index: number) {
    e.preventDefault();
    dragOverIndex = index;
  }

  function handleDrop(index: number) {
    if (draggedIndex !== null && draggedIndex !== index) {
      blocks.moveBlock(draggedIndex, index);
    }
    draggedIndex = null;
    dragOverIndex = null;
  }

  function handleDragEnd() {
    draggedIndex = null;
    dragOverIndex = null;
  }

  function selectBlock(id: string) {
    selectedBlockId.set($selectedBlockId === id ? null : id);
  }
</script>

<section class="editor">
  <div class="editor-header">
    <h2>Your README</h2>
    <span class="block-count">{$blocks.length} blocks</span>
  </div>

  <div class="blocks-container">
    {#if $blocks.length === 0}
      <div class="empty-state">
        <p>No blocks yet</p>
        <p class="hint">Click a block type in the sidebar to get started</p>
      </div>
    {:else}
      {#each $blocks as block, index (block.id)}
        <div
          class={["block-wrapper", {
            dragging: draggedIndex === index,
            "drag-over": dragOverIndex === index,
          }]}
          draggable="true"
          role="listitem"
          ondragstart={() => handleDragStart(index)}
          ondragover={(e) => handleDragOver(e, index)}
          ondrop={() => handleDrop(index)}
          ondragend={handleDragEnd}
        >
          <BlockCard
            {block}
            isSelected={$selectedBlockId === block.id}
            onSelect={() => selectBlock(block.id)}
            onRemove={() => blocks.removeBlock(block.id)}
          />
        </div>
      {/each}
    {/if}
  </div>
</section>

<style>
  .editor {
    flex: 1;
    display: flex;
    flex-direction: column;
    background: var(--bg-primary);
    border-right: 1px solid var(--border-color);
    min-width: 300px;
  }

  .editor-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border-color);
  }

  .editor-header h2 {
    font-size: 14px;
    font-weight: 600;
  }

  .block-count {
    font-size: 12px;
    color: var(--text-secondary);
  }

  .blocks-container {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 200px;
    color: var(--text-secondary);
    text-align: center;
  }

  .empty-state .hint {
    font-size: 12px;
    margin-top: 8px;
  }

  .block-wrapper {
    transition: all 0.2s;
  }

  .block-wrapper.dragging {
    opacity: 0.5;
  }

  .block-wrapper.drag-over {
    border-top: 2px solid var(--accent);
  }
</style>
