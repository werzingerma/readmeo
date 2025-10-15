<script lang="ts">
  import type { Block } from "../stores/blocks";
  import { blocks } from "../stores/blocks";
  import { getAvailableSkills, getAvailablePlatforms } from "../utils/markdown";

  interface Props {
    block: Block;
  }

  let { block }: Props = $props();

  function update(field: string, value: any) {
    blocks.updateBlock(block.id, { [field]: value });
  }

  function updateNested(field: string, index: number, key: string, value: any) {
    const arr = [...(block.data[field] as any[])];
    arr[index] = { ...arr[index], [key]: value };
    blocks.updateBlock(block.id, { [field]: arr });
  }

  function addToArray(field: string, item: any) {
    const arr = [...(block.data[field] as any[]), item];
    blocks.updateBlock(block.id, { [field]: arr });
  }

  function removeFromArray(field: string, index: number) {
    const arr = (block.data[field] as any[]).filter((_, i) => i !== index);
    blocks.updateBlock(block.id, { [field]: arr });
  }

  const availableSkills = getAvailableSkills();
  const availablePlatforms = getAvailablePlatforms();
</script>

<div class="block-editor">
  {#if block.type === "header"}
    <label class="field">
      <span>Name</span>
      <input type="text" value={block.data.name} oninput={(e) => update("name", e.currentTarget.value)} />
    </label>
    <label class="field">
      <span>Tagline</span>
      <input type="text" value={block.data.tagline} oninput={(e) => update("tagline", e.currentTarget.value)} />
    </label>
    <label class="checkbox">
      <input type="checkbox" checked={block.data.showWave} onchange={(e) => update("showWave", e.currentTarget.checked)} />
      <span>Show wave emoji</span>
    </label>
    <label class="checkbox">
      <input type="checkbox" checked={block.data.showTyping} onchange={(e) => update("showTyping", e.currentTarget.checked)} />
      <span>Show typing animation</span>
    </label>
    {#if block.data.showTyping}
      <label class="field">
        <span>Typing texts (comma separated)</span>
        <input type="text" value={block.data.typingTexts.join(", ")} oninput={(e) => update("typingTexts", e.currentTarget.value.split(",").map((s: string) => s.trim()))} />
      </label>
    {/if}

  {:else if block.type === "about"}
    <label class="field">
      <span>About text</span>
      <textarea rows="3" value={block.data.text} oninput={(e) => update("text", e.currentTarget.value)}></textarea>
    </label>
    <label class="checkbox">
      <input type="checkbox" checked={block.data.showBullets} onchange={(e) => update("showBullets", e.currentTarget.checked)} />
      <span>Show bullet points</span>
    </label>
    {#if block.data.showBullets}
      <div class="list-field">
        <span class="list-label">Bullet points</span>
        {#each block.data.bullets as bullet, i}
          <div class="list-item">
            <input type="text" value={bullet} oninput={(e) => {
              const arr = [...block.data.bullets];
              arr[i] = e.currentTarget.value;
              update("bullets", arr);
            }} />
            <button class="remove-item" onclick={() => removeFromArray("bullets", i)}>×</button>
          </div>
        {/each}
        <button class="add-btn" onclick={() => addToArray("bullets", "New point")}>+ Add point</button>
      </div>
    {/if}

  {:else if block.type === "skills"}
    <label class="field">
      <span>Section title</span>
      <input type="text" value={block.data.title} oninput={(e) => update("title", e.currentTarget.value)} />
    </label>
    <div class="list-field">
      <span class="list-label">Skills</span>
      {#each block.data.skills as skill, i}
        <div class="list-item skill-item">
          <input type="text" placeholder="Name" value={skill.name} oninput={(e) => updateNested("skills", i, "name", e.currentTarget.value)} />
          <select value={skill.icon} onchange={(e) => updateNested("skills", i, "icon", e.currentTarget.value)}>
            {#each availableSkills as s}
              <option value={s}>{s}</option>
            {/each}
          </select>
          <button class="remove-item" onclick={() => removeFromArray("skills", i)}>×</button>
        </div>
      {/each}
      <button class="add-btn" onclick={() => addToArray("skills", { name: "New Skill", icon: "typescript" })}>+ Add skill</button>
    </div>

  {:else if block.type === "stats"}
    <label class="field">
      <span>GitHub username</span>
      <input type="text" value={block.data.username} oninput={(e) => update("username", e.currentTarget.value)} />
    </label>
    <label class="field">
      <span>Theme</span>
      <select value={block.data.theme} onchange={(e) => update("theme", e.currentTarget.value)}>
        <option value="github_dark">GitHub Dark</option>
        <option value="radical">Radical</option>
        <option value="tokyonight">Tokyo Night</option>
        <option value="dracula">Dracula</option>
        <option value="nord">Nord</option>
        <option value="gruvbox">Gruvbox</option>
      </select>
    </label>
    <label class="checkbox">
      <input type="checkbox" checked={block.data.showStats} onchange={(e) => update("showStats", e.currentTarget.checked)} />
      <span>Show stats card</span>
    </label>
    <label class="checkbox">
      <input type="checkbox" checked={block.data.showStreak} onchange={(e) => update("showStreak", e.currentTarget.checked)} />
      <span>Show streak stats</span>
    </label>
    <label class="checkbox">
      <input type="checkbox" checked={block.data.showLanguages} onchange={(e) => update("showLanguages", e.currentTarget.checked)} />
      <span>Show top languages</span>
    </label>

  {:else if block.type === "social"}
    <div class="list-field">
      <span class="list-label">Social links</span>
      {#each block.data.links as link, i}
        <div class="list-item social-item">
          <select value={link.platform} onchange={(e) => updateNested("links", i, "platform", e.currentTarget.value)}>
            {#each availablePlatforms as p}
              <option value={p}>{p}</option>
            {/each}
          </select>
          <input type="text" placeholder="Username / URL" value={link.username} oninput={(e) => updateNested("links", i, "username", e.currentTarget.value)} />
          <button class="remove-item" onclick={() => removeFromArray("links", i)}>×</button>
        </div>
      {/each}
      <button class="add-btn" onclick={() => addToArray("links", { platform: "twitter", url: "", username: "" })}>+ Add link</button>
    </div>

  {:else if block.type === "projects"}
    <label class="field">
      <span>Section title</span>
      <input type="text" value={block.data.title} oninput={(e) => update("title", e.currentTarget.value)} />
    </label>
    <div class="list-field">
      <span class="list-label">Projects</span>
      {#each block.data.repos as repo, i}
        <div class="project-item">
          <input type="text" placeholder="Project name" value={repo.name} oninput={(e) => updateNested("repos", i, "name", e.currentTarget.value)} />
          <input type="text" placeholder="URL" value={repo.url} oninput={(e) => updateNested("repos", i, "url", e.currentTarget.value)} />
          <textarea placeholder="Description" rows="2" value={repo.description} oninput={(e) => updateNested("repos", i, "description", e.currentTarget.value)}></textarea>
          <button class="remove-item full" onclick={() => removeFromArray("repos", i)}>Remove</button>
        </div>
      {/each}
      <button class="add-btn" onclick={() => addToArray("repos", { name: "", description: "", url: "" })}>+ Add project</button>
    </div>

  {:else if block.type === "custom"}
    <label class="field">
      <span>Custom Markdown</span>
      <textarea rows="8" value={block.data.markdown} oninput={(e) => update("markdown", e.currentTarget.value)}></textarea>
    </label>
  {/if}
</div>

<style>
  .block-editor {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding-top: 14px;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .field span {
    font-size: 12px;
    color: var(--text-secondary);
  }

  .field input, .field textarea, .field select {
    width: 100%;
  }

  textarea {
    resize: vertical;
    min-height: 60px;
  }

  select {
    padding: 8px 12px;
    background: var(--bg-tertiary);
    border: 1px solid var(--border-color);
    border-radius: 6px;
    color: var(--text-primary);
  }

  .checkbox {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }

  .checkbox input {
    width: 16px;
    height: 16px;
    accent-color: var(--accent);
  }

  .checkbox span {
    font-size: 13px;
  }

  .list-field {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .list-label {
    font-size: 12px;
    color: var(--text-secondary);
  }

  .list-item {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .list-item input {
    flex: 1;
  }

  .skill-item select {
    width: 120px;
  }

  .social-item select {
    width: 100px;
  }

  .project-item {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 10px;
    background: var(--bg-tertiary);
    border-radius: 6px;
  }

  .remove-item {
    width: 28px;
    height: 28px;
    border-radius: 4px;
    color: var(--text-secondary);
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .remove-item:hover {
    background: var(--danger);
    color: white;
  }

  .remove-item.full {
    width: auto;
    padding: 4px 12px;
    font-size: 12px;
  }

  .add-btn {
    padding: 8px;
    border-radius: 6px;
    border: 1px dashed var(--border-color);
    color: var(--text-secondary);
    font-size: 12px;
    transition: all 0.2s;
  }

  .add-btn:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
</style>
