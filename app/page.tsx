"use client";

import { useMemo, useState } from "react";
import words from "../data/nippon-words.json";

export default function Home() {
  const [query, setQuery] = useState("");
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return words;
    return words.filter(
      (word) =>
        word.romaji.toLowerCase().includes(q) ||
        word.translation.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12">
        <header className="flex flex-col gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Nippon Card
            </p>
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Find a word by romaji
            </h1>
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="search"
              className="text-sm font-medium text-zinc-600"
            >
              Search by romaji and meaning
            </label>
            <input
              id="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try: taberu or eat"
              className="h-11 rounded-2xl border border-zinc-200 bg-white px-4 text-sm shadow-sm outline-none transition focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200"
            />
            <p className="text-xs text-zinc-500">
              Showing {filtered.length} of {words.length} words
            </p>
          </div>
        </header>

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {filtered.map((word) => (
            <button
              key={word.id}
              type="button"
              onClick={() =>
                setFlipped((prev) => ({ ...prev, [word.id]: !prev[word.id] }))
              }
              aria-pressed={!!flipped[word.id]}
              className="group relative h-48 rounded-3xl text-left [perspective:1000px]"
            >
              <div
                className={`relative h-full w-full rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition-transform duration-500 [transform-style:preserve-3d] ${
                  flipped[word.id] ? "[transform:rotateY(180deg)]" : ""
                }`}
              >
                <div className="absolute inset-0 flex h-full w-full flex-col rounded-3xl p-5 [backface-visibility:hidden]">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="rounded-full border border-zinc-200 px-2 py-1 uppercase">
                      {word.tag}
                    </span>
                    <span>{word.id}</span>
                  </div>
                  <div className="mt-6 space-y-2">
                    <p className="text-2xl font-semibold tracking-tight text-zinc-900">
                      {word.kana}
                    </p>
                    <p className="text-sm font-medium text-zinc-600">
                      {word.romaji}
                    </p>
                  </div>
                  <p className="mt-auto text-xs text-zinc-400">Tap to flip</p>
                </div>
                <div className="absolute inset-0 flex h-full w-full flex-col justify-between rounded-3xl bg-zinc-900 p-5 text-white backface-hidden [transform:rotateY(180deg)]">
                  <div className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                    Meaning
                  </div>
                  <div>
                    <p className="text-2xl font-semibold leading-tight">
                      {word.translation}
                    </p>
                    <p className="mt-2 text-sm text-zinc-300">{word.romaji}</p>
                  </div>
                  <p className="text-xs text-zinc-400">Tap to return</p>
                </div>
              </div>
            </button>
          ))}
        </section>
      </main>
    </div>
  );
}
