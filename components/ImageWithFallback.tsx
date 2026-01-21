"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

const placeholderStyle =
  "flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs uppercase tracking-[0.3em] text-slate-400";

type ImageWithFallbackProps = ImageProps & {
  fallbackLabel?: string;
  rounded?: boolean;
};

export default function ImageWithFallback({
  fallbackLabel = "Image",
  rounded = true,
  className,
  ...props
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`${placeholderStyle} ${rounded ? "rounded-2xl" : ""} ${
          className ?? ""
        }`}
      >
        {fallbackLabel}
      </div>
    );
  }

  return (
    <Image
      {...props}
      className={`${rounded ? "rounded-2xl" : ""} ${className ?? ""}`}
      onError={() => setError(true)}
    />
  );
}
