import type { Block, HeaderData, AboutData, SkillsData, StatsData, SocialData, ProjectsData, CustomData } from "../stores/blocks";

// TODO: add more icons, maybe load from a config file?
const SKILL_ICONS: Record<string, string> = {
  typescript: "https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white",
  javascript: "https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black",
  react: "https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB",
  vue: "https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vue.js&logoColor=4FC08D",
  svelte: "https://img.shields.io/badge/Svelte-4A4A55?style=for-the-badge&logo=svelte&logoColor=FF3E00",
  nodejs: "https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white",
  python: "https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white",
  rust: "https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white",
  go: "https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white",
  java: "https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white",
  csharp: "https://img.shields.io/badge/C%23-239120?style=for-the-badge&logo=c-sharp&logoColor=white",
  cpp: "https://img.shields.io/badge/C%2B%2B-00599C?style=for-the-badge&logo=c%2B%2B&logoColor=white",
  php: "https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white",
  ruby: "https://img.shields.io/badge/Ruby-CC342D?style=for-the-badge&logo=ruby&logoColor=white",
  swift: "https://img.shields.io/badge/Swift-FA7343?style=for-the-badge&logo=swift&logoColor=white",
  kotlin: "https://img.shields.io/badge/Kotlin-0095D5?style=for-the-badge&logo=kotlin&logoColor=white",
  html: "https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white",
  css: "https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white",
  sass: "https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white",
  tailwind: "https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white",
  bootstrap: "https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white",
  nextjs: "https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white",
  nuxt: "https://img.shields.io/badge/Nuxt.js-00C58E?style=for-the-badge&logo=nuxt.js&logoColor=white",
  express: "https://img.shields.io/badge/Express.js-404D59?style=for-the-badge",
  nestjs: "https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white",
  django: "https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white",
  flask: "https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white",
  spring: "https://img.shields.io/badge/Spring-6DB33F?style=for-the-badge&logo=spring&logoColor=white",
  docker: "https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white",
  kubernetes: "https://img.shields.io/badge/Kubernetes-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white",
  aws: "https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=white",
  gcp: "https://img.shields.io/badge/GCP-4285F4?style=for-the-badge&logo=google-cloud&logoColor=white",
  azure: "https://img.shields.io/badge/Azure-0089D6?style=for-the-badge&logo=microsoft-azure&logoColor=white",
  mongodb: "https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white",
  postgresql: "https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white",
  mysql: "https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white",
  redis: "https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white",
  graphql: "https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white",
  git: "https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white",
  github: "https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white",
  vscode: "https://img.shields.io/badge/VS_Code-007ACC?style=for-the-badge&logo=visual-studio-code&logoColor=white",
  figma: "https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white",
  linux: "https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black",
};

const SOCIAL_BADGES: Record<string, (username: string) => string> = {
  twitter: (u) => `[![Twitter](https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/${u})`,
  linkedin: (u) => `[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/${u})`,
  github: (u) => `[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/${u})`,
  youtube: (u) => `[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtube.com/@${u})`,
  twitch: (u) => `[![Twitch](https://img.shields.io/badge/Twitch-9146FF?style=for-the-badge&logo=twitch&logoColor=white)](https://twitch.tv/${u})`,
  discord: (u) => `[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/${u})`,
  instagram: (u) => `[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/${u})`,
  email: (u) => `[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:${u})`,
  website: (u) => `[![Website](https://img.shields.io/badge/Website-000000?style=for-the-badge&logo=About.me&logoColor=white)](${u})`,
};

export function generateMarkdown(blocks: Block[]): string {
  return blocks.map((block) => generateBlockMarkdown(block)).join("\n\n");
}

function generateBlockMarkdown(block: Block): string {
  switch (block.type) {
    case "header":
      return generateHeader(block.data as HeaderData);
    case "about":
      return generateAbout(block.data as AboutData);
    case "skills":
      return generateSkills(block.data as SkillsData);
    case "stats":
      return generateStats(block.data as StatsData);
    case "social":
      return generateSocial(block.data as SocialData);
    case "projects":
      return generateProjects(block.data as ProjectsData);
    case "custom":
      return (block.data as CustomData).markdown;
    default:
      return "";
  }
}

function generateHeader(data: HeaderData): string {
  const lines: string[] = [];

  if (data.showWave) {
    lines.push(`# Hi there, I'm ${data.name} 👋`);
  } else {
    lines.push(`# ${data.name}`);
  }

  if (data.tagline) {
    lines.push(`### ${data.tagline}`);
  }

  if (data.showTyping && data.typingTexts.length > 0) {
    const text = data.typingTexts.join(";");
    lines.push("");
    lines.push(`[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&pause=1000&color=58A6FF&width=435&lines=${encodeURIComponent(text)})](https://git.io/typing-svg)`);
  }

  return lines.join("\n");
}

function generateAbout(data: AboutData): string {
  const lines: string[] = [];

  lines.push("## About Me");
  lines.push("");
  lines.push(data.text);

  if (data.showBullets && data.bullets.length > 0) {
    lines.push("");
    data.bullets.forEach((bullet) => {
      lines.push(`- ${bullet}`);
    });
  }

  return lines.join("\n");
}

function generateSkills(data: SkillsData): string {
  const lines: string[] = [];

  lines.push(`## ${data.title}`);
  lines.push("");

  if (data.style === "badges") {
    const badges = data.skills
      .map((skill) => {
        const icon = SKILL_ICONS[skill.icon.toLowerCase()];
        return icon ? `![${skill.name}](${icon})` : `\`${skill.name}\``;
      })
      .join(" ");
    lines.push(badges);
  } else {
    data.skills.forEach((skill) => {
      lines.push(`- ${skill.name}`);
    });
  }

  return lines.join("\n");
}

function generateStats(data: StatsData): string {
  const lines: string[] = [];

  lines.push("## GitHub Stats");
  lines.push("");

  if (data.showStats) {
    lines.push(`![GitHub Stats](https://github-readme-stats.vercel.app/api?username=${data.username}&show_icons=true&theme=${data.theme})`);
    lines.push("");
  }

  if (data.showStreak) {
    lines.push(`![GitHub Streak](https://github-readme-streak-stats.herokuapp.com/?user=${data.username}&theme=${data.theme})`);
    lines.push("");
  }

  if (data.showLanguages) {
    lines.push(`![Top Languages](https://github-readme-stats.vercel.app/api/top-langs/?username=${data.username}&layout=compact&theme=${data.theme})`);
  }

  return lines.join("\n");
}

function generateSocial(data: SocialData): string {
  const lines: string[] = [];

  lines.push("## Connect with Me");
  lines.push("");

  const badges = data.links
    .map((link) => {
      const generator = SOCIAL_BADGES[link.platform.toLowerCase()];
      return generator ? generator(link.username) : "";
    })
    .filter(Boolean)
    .join(" ");

  lines.push(badges);

  return lines.join("\n");
}

function generateProjects(data: ProjectsData): string {
  const lines: string[] = [];

  lines.push(`## ${data.title}`);
  lines.push("");

  data.repos.forEach((repo) => {
    lines.push(`### [${repo.name}](${repo.url})`);
    lines.push(repo.description);
    lines.push("");
  });

  return lines.join("\n");
}

export function getAvailableSkills(): string[] {
  return Object.keys(SKILL_ICONS);
}

export function getAvailablePlatforms(): string[] {
  return Object.keys(SOCIAL_BADGES);
}
