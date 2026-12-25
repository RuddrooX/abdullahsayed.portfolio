"use client";

import Link from "next/link";
import { useState } from "react";
import type { PostCard } from "@/lib/posts";
import { Cover } from "./Cover";

export function PostGrid({ posts, heading: Heading = "h3" }: { posts: PostCard[]; heading?: "h2" | "h3" }) {
  return (
    <div className="grid gap-x-6 gap-y-7 md:grid-cols-2 md:gap-y-11 lg:grid-cols-3">
      {posts.map((post) => (
        <Link key={post.slug} href={`/blog/${post.slug}`} className="group grid grid-cols-[116px_1fr] items-center gap-x-4 md:block">
          <Cover name={post.cover} className="aspect-square w-full rounded-2xl md:aspect-[1.9] md:rounded-[22px]" />
          <div>
            <p className="text-[14px] text-mute md:mt-4">{post.stage}, {post.minutes} min read</p>
            <Heading className="mt-0.5 text-lg leading-snug font-semibold tracking-tight group-hover:text-acc md:mt-1 md:text-[21px]">{post.title}</Heading>
            <p className="mt-1 hidden text-[16px] leading-snug text-mute min-[430px]:block">{post.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** All posts, with one button for each stage of a sale. */
export function PostFilter({ posts, stages }: { posts: PostCard[]; stages: readonly string[] }) {
  const [stage, setStage] = useState("All");
  const shown = posts.filter((post) => stage === "All" || post.stage === stage);
  return (
    <>
      <div role="group" aria-label="Show posts about" className="no-bar -mx-6 mb-9 flex gap-2 overflow-x-auto px-6 py-1">
        {["All", ...stages].map((name) => (
          <button key={name} type="button" aria-pressed={stage === name} onClick={() => setStage(name)}
            className={`min-h-11 flex-none rounded-xl px-4 text-base font-medium transition-colors ${stage === name ? "bg-brand text-white" : "bg-tint text-ink hover:text-acc"}`}>
            {name}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{shown.length} posts</p>
      <PostGrid posts={shown} heading="h2" />
    </>
  );
}
