"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveLink } from "@/app/actions/links";
import Toast from "@/components/Toast";

interface PreviewData {
  url: string;
  title: string;
  description: string;
  image?: string;
  domain: string;
}

export default function AddLinkForm() {
  const router = useRouter();
  const [urlInput, setUrlInput] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [preview, setPreview] = useState<PreviewData | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    tone: "success" | "error";
  } | null>(null);
  const [isSaving, startSaving] = useTransition();

  async function handleFetch() {
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setError("Paste a URL first.");
      return;
    }

    setError(null);
    setPreview(null);
    setImageFailed(false);
    setIsFetching(true);

    try {
      const res = await fetch("/api/fetch-og", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
      });

      const data = (await res.json()) as PreviewData & { error?: string };

      if (!res.ok) {
        setError(data.error ?? "Could not fetch metadata for that URL.");
        return;
      }

      setUrlInput(data.url);
      setPreview({
        url: data.url,
        title: data.title,
        description: data.description,
        image: data.image,
        domain: data.domain,
      });
    } catch {
      setError("Network error while fetching metadata. Please try again.");
    } finally {
      setIsFetching(false);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const targetUrl = preview?.url || urlInput.trim();

    if (!targetUrl || !preview?.title) {
      setToast({ message: "paste a url and fetch first", tone: "error" });
      window.setTimeout(() => setToast(null), 2200);
      return;
    }

    setError(null);
    startSaving(async () => {
      const result = await saveLink({
        url: targetUrl,
        title: preview.title,
        description: preview.description,
        image: preview.image,
        tags: tagsInput,
      });

      if (!result.ok) {
        setError(result.error);
        setToast({ message: result.error, tone: "error" });
        return;
      }

      setToast({ message: "link saved ✓", tone: "success" });
      router.push("/dashboard?saved=1");
      router.refresh();
    });
  }

  const showPreviewImage = Boolean(preview?.image) && !imageFailed;

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="link-url"
            className="mb-1.5 block font-mono text-[11px] text-[#555]"
          >
            url
          </label>
          <div className="flex gap-2">
            <input
              id="link-url"
              type="url"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (error) setError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void handleFetch();
                }
              }}
              placeholder="https://..."
              className="flex-1 rounded-[8px] border border-[#333] bg-[#161616] px-3.5 py-2.5 font-mono text-[13px] text-[#e8e8e8] placeholder-[#444] outline-none transition-colors focus:border-[#c8f04a]"
            />
            <button
              type="button"
              onClick={() => void handleFetch()}
              disabled={isFetching || isSaving}
              className="shrink-0 whitespace-nowrap rounded-[8px] border border-[#333] bg-[#1e1e1e] px-4 py-2.5 font-mono text-xs text-[#c8f04a] transition-all hover:border-[#c8f04a] hover:bg-[#c8f04a]/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isFetching ? "..." : "fetch →"}
            </button>
          </div>
        </div>

        {isFetching ? (
          <p className="animate-pulse py-1 font-mono text-xs text-[#555]">
            fetching metadata...
          </p>
        ) : null}

        {error ? (
          <p className="rounded-[8px] border border-[#ff6b6b33] bg-[#ff6b6b11] px-3 py-2 font-mono text-xs text-[#ff6b6b]">
            {error}
          </p>
        ) : null}

        {preview ? (
          <div className="rounded-[10px] border border-[#2a2a2a] bg-[#161616] p-3.5 animate-in fade-in slide-in-from-top-1 duration-200">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[6px] bg-[#c8f04a]/15 text-xl">
                {showPreviewImage ? (
                  // External OG images come from arbitrary user-submitted domains.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={preview.image}
                    alt={preview.title}
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span aria-hidden="true">🔗</span>
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                <input
                  type="text"
                  value={preview.title}
                  onChange={(e) =>
                    setPreview((prev) =>
                      prev ? { ...prev, title: e.target.value } : prev
                    )
                  }
                  aria-label="Fetched title"
                  className="w-full rounded-[6px] border border-transparent bg-transparent px-1 py-0.5 text-[13px] font-medium text-[#e8e8e8] outline-none transition-colors hover:border-[#2a2a2a] focus:border-[#c8f04a]"
                />
                <textarea
                  rows={2}
                  value={preview.description}
                  onChange={(e) =>
                    setPreview((prev) =>
                      prev ? { ...prev, description: e.target.value } : prev
                    )
                  }
                  aria-label="Fetched description"
                  placeholder="Add a short description (optional)"
                  className="w-full resize-none rounded-[6px] border border-transparent bg-transparent px-1 py-0.5 text-[11px] leading-[1.5] text-[#888] placeholder-[#444] outline-none transition-colors hover:border-[#2a2a2a] focus:border-[#c8f04a]"
                />
                <p className="px-1 font-mono text-[10px] text-[#444]">
                  {preview.domain}
                </p>
              </div>
            </div>
          </div>
        ) : null}

        <div>
          <label
            htmlFor="link-tags"
            className="mb-1.5 block font-mono text-[11px] text-[#555]"
          >
            tags (comma separated)
          </label>
          <input
            id="link-tags"
            type="text"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="design, tools, reference"
            className="w-full rounded-[8px] border border-[#333] bg-[#161616] px-3.5 py-2.5 font-mono text-[13px] text-[#e8e8e8] placeholder-[#444] outline-none transition-colors focus:border-[#c8f04a]"
          />
        </div>

        <button
          type="submit"
          disabled={isSaving || isFetching}
          className="mt-2 w-full rounded-[8px] bg-[#c8f04a] py-3 text-sm font-medium text-[#0f0f0f] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? "saving..." : "save link"}
        </button>
      </form>

      <Toast message={toast?.message ?? null} tone={toast?.tone} />
    </>
  );
}
