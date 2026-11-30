"use client";

import { useEffect, useState } from "react";
import { marked, type Tokens } from "marked";
import { CONFIG } from "@/data/config";
import { TailSpin } from "react-loader-spinner";
import BackHome from "@/components/BackHome";

const renderer = new marked.Renderer();

renderer.blockquote = function ({ tokens }: Tokens.Blockquote) {
  return `<blockquote class="border-l-2 border-white/20 pl-4 italic text-zinc-300 my-6">${this.parser.parse(tokens)}</blockquote>`;
};

renderer.paragraph = function ({ tokens }: Tokens.Paragraph) {
  return `<p class="mb-4 text-zinc-400 leading-relaxed">${this.parser.parseInline(tokens)}</p>`;
};

renderer.hr = () => `<hr class="my-10 border-white/10" />`;

renderer.heading = function ({ tokens, depth, text }: Tokens.Heading) {
  const sizes: Record<number, string> = {
    2: "text-2xl md:text-3xl font-bold text-white",
    3: "text-xl md:text-2xl font-semibold text-zinc-100",
  };
  const size = sizes[depth] ?? "text-lg font-semibold text-zinc-100";

  const id = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return `<h${depth} class="${size} mt-10 mb-4 tracking-tight anchor-heading scroll-mt-8" id="${id}"><a href="#${id}" class="anchor" aria-label="Link to this section"></a>${this.parser.parseInline(tokens)}</h${depth}>`;
};

marked.setOptions({ renderer });

export default function RedPilled() {
  const [htmlContent, setHtmlContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/redpilled.md")
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      })
      .then(async (markdown) => setHtmlContent(await marked(markdown)))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16 text-white">
      <div className="max-w-3xl w-full space-y-8">
        <header className="text-center">
          <p className="font-mono text-xs tracking-widest text-zinc-500 uppercase">
            You took the red pill
          </p>
          <h1 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tight">
            The Pale Blue Dot
          </h1>
        </header>

        <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
          <video src={CONFIG.PALE_BLUE_DOT_MP4} controls playsInline className="w-full h-full" />
        </div>

        <article className="text-left text-base leading-relaxed rounded-2xl bg-[#111113]/80 backdrop-blur-sm border border-white/5 px-5 py-6 md:px-10 md:py-8">
          {loading ? (
            <div className="flex justify-center items-center h-60">
              <TailSpin height={36} width={36} color="#a1a1aa" ariaLabel="loading" />
            </div>
          ) : error ? (
            <p className="text-zinc-500 text-center py-12">
              Couldn&apos;t load the truth right now. Try again later.
            </p>
          ) : (
            <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
          )}
        </article>

        <div className="text-center">
          <BackHome />
        </div>
      </div>
    </main>
  );
}
