<script lang="ts">
  import "./app.css";
  import Sidebar from "./lib/components/Sidebar.svelte";
  import Editor from "./lib/components/Editor.svelte";
  import Preview from "./lib/components/Preview.svelte";
  import Toolbar from "./lib/components/Toolbar.svelte";
</script>

<main class="app">
  <Toolbar />
  <div class="content">
    <Sidebar />
    <Editor />
    <Preview />
  </div>
</main>

<style>
  .app {
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
  }

  .content {
    display: flex;
    flex: 1;
    overflow: hidden;
  }
</style>
