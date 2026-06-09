"use client";

import { useState } from "react";

type ImageUploadProps = {
  name: string;
  defaultValue?: string | null;
};

export function ImageUpload({ name, defaultValue }: ImageUploadProps) {
  const [url, setUrl] = useState(defaultValue || "");
  const [message, setMessage] = useState("");

  async function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setMessage("アップロード中...");
    const formData = new FormData();
    formData.append("file", file);
    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData
    });
    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error || "アップロードに失敗しました。");
      return;
    }
    setUrl(result.url);
    setMessage("アップロードしました。");
  }

  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={url} />
      <input
        type="file"
        accept="image/*"
        onChange={onChange}
        className="block w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm"
      />
      {url ? (
        <div className="overflow-hidden rounded-2xl border border-stone-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="アップロード画像" className="h-40 w-full object-cover" />
        </div>
      ) : null}
      {message ? <p className="text-sm text-stone-500">{message}</p> : null}
    </div>
  );
}
