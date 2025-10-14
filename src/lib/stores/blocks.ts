import { writable, derived } from "svelte/store";

export type BlockType = "header" | "about" | "skills" | "stats" | "social" | "projects" | "custom";

export interface Block {
  id: string;
  type: BlockType;
  data: Record<string, any>;
}

export interface HeaderData {
  name: string;
  tagline: string;
  showWave: boolean;
  showTyping: boolean;
  typingTexts: string[];
}

export interface AboutData {
  text: string;
  showBullets: boolean;
  bullets: string[];
}

export interface SkillsData {
  title: string;
  skills: Array<{ name: string; icon: string }>;
  style: "badges" | "icons" | "list";
}

export interface StatsData {
  username: string;
  showStats: boolean;
  showStreak: boolean;
  showLanguages: boolean;
  theme: string;
}

export interface SocialData {
  links: Array<{ platform: string; url: string; username: string }>;
  style: "badges" | "icons";
}

export interface ProjectsData {
  title: string;
  repos: Array<{ name: string; description: string; url: string }>;
}

export interface CustomData {
  markdown: string;
}

// TODO: persist to localStorage or tauri store
function createBlockStore() {
  const { subscribe, set, update } = writable<Block[]>([]);

  return {
    subscribe,
    set,
    addBlock: (type: BlockType) => {
      const id = crypto.randomUUID();
      const defaultData = getDefaultData(type);
      update((blocks) => [...blocks, { id, type, data: defaultData }]);
    },
    removeBlock: (id: string) => {
      update((blocks) => blocks.filter((b) => b.id !== id));
    },
    updateBlock: (id: string, data: Record<string, any>) => {
      update((blocks) =>
        blocks.map((b) => (b.id === id ? { ...b, data: { ...b.data, ...data } } : b))
      );
    },
    moveBlock: (fromIndex: number, toIndex: number) => {
      update((blocks) => {
        const newBlocks = [...blocks];
        const [moved] = newBlocks.splice(fromIndex, 1);
        newBlocks.splice(toIndex, 0, moved);
        return newBlocks;
      });
    },
    reset: () => set([]),
    loadBlocks: (blocks: Block[]) => set(blocks),
  };
}

function getDefaultData(type: BlockType): Record<string, any> {
  switch (type) {
    case "header":
      return {
        name: "Your Name",
        tagline: "A passionate developer",
        showWave: true,
        showTyping: false,
        typingTexts: ["Developer", "Designer", "Creator"],
      } as HeaderData;
    case "about":
      return {
        text: "I'm a software developer who loves building things.",
        showBullets: true,
        bullets: [
          "Currently working on cool projects",
          "Learning new technologies",
          "Open to collaboration",
        ],
      } as AboutData;
    case "skills":
      return {
        title: "Tech Stack",
        skills: [
          { name: "TypeScript", icon: "typescript" },
          { name: "React", icon: "react" },
          { name: "Node.js", icon: "nodejs" },
        ],
        style: "badges",
      } as SkillsData;
    case "stats":
      return {
        username: "your-username",
        showStats: true,
        showStreak: true,
        showLanguages: true,
        theme: "github_dark",
      } as StatsData;
    case "social":
      return {
        links: [
          { platform: "twitter", url: "https://twitter.com/", username: "username" },
          { platform: "linkedin", url: "https://linkedin.com/in/", username: "username" },
        ],
        style: "badges",
      } as SocialData;
    case "projects":
      return {
        title: "Featured Projects",
        repos: [],
      } as ProjectsData;
    case "custom":
      return {
        markdown: "## Custom Section\n\nAdd your own markdown here!",
      } as CustomData;
    default:
      return {};
  }
}

export const blocks = createBlockStore();
export const selectedBlockId = writable<string | null>(null);

export const selectedBlock = derived(
  [blocks, selectedBlockId],
  ([$blocks, $selectedBlockId]) => {
    if (!$selectedBlockId) return null;
    return $blocks.find((b) => b.id === $selectedBlockId) || null;
  }
);
