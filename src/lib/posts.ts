import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { marked, type Token } from "marked";
import type { StaticImageData } from "next/image";
import covers from "@/data/covers.json";
import call from "@/images/call.webp";
import desk from "@/images/desk.webp";
import office from "@/images/office.webp";

export type CoverName = keyof typeof covers.pictures;
export const stages = ["Find", "Reach", "Qualify", "Close", "Grow", "Hire"] as const;
export type Stage = (typeof stages)[number];

/** What a card needs. Safe to send to the browser. */
export type PostCard = { slug: string; title: string; summary: string; stage: Stage; cover: CoverName; minutes: number };
export type Post = PostCard & { ask: string; photo?: { src: StaticImageData; alt: string }; body: Token[] };

const photos: Record<string, Post["photo"]> = {
  call: { src: call, alt: "Laptop screen showing Abdullah joining a video call" },
  desk: { src: desk, alt: "Abdullah’s desk with a calling dashboard on the monitor" },
  office: { src: office, alt: "Abdullah at his desk, reflected in an office window" },
};
const folder = join(process.cwd(), "content/blog");

function read(file: string): Post {
  const slug = file.match(/^\d+-([a-z0-9-]+)\.md$/)?.[1];
  const [, details, text] = readFileSync(join(folder, file), "utf8").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  if (!slug || !details) throw new Error(`content/blog/${file} needs a name like 13-my-post.md and its details between two --- lines`);
  const info = Object.fromEntries(details.split("\n").map((line) => line.split(/:\s(.*)/s).slice(0, 2)));
  const stage = stages.find((name) => name === info.stage);
  if (!info.title || !info.summary || !stage || !(info.cover in covers.pictures)) throw new Error(`content/blog/${file} needs a title, summary, stage and cover`);
  return {
    slug, stage, title: info.title, summary: info.summary, cover: info.cover as CoverName,
    minutes: Math.max(1, Math.round(text.split(/\s+/).length / 200)),
    ask: info.ask ?? "Still doing all the selling yourself? Tell me what you sell.",
    photo: photos[info.photo], body: marked.lexer(text),
  };
}

/** Every post, highest number first. */
export const posts = readdirSync(folder).filter((file) => file.endsWith(".md")).sort().reverse().map(read);

export const card = ({ slug, title, summary, stage, cover, minutes }: Post): PostCard => ({ slug, title, summary, stage, cover, minutes });
