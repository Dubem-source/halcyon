"use client";
import Image from "next/image";
import { useState } from "react";

// Fills its (relative) parent. Shows a warm gradient behind the photo, so a
// broken or slow image link never leaves an ugly empty box.
export default function SafeImage({
  src,
  alt,
  sizes = "100vw",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="absolute inset-0 bg-linear-to-br from-[#d9c5ae] to-[#b07a5a]">
      {!failed && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={`object-cover ${className}`}
        />
      )}
    </div>
  );
}
