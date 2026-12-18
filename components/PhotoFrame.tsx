import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Icon } from "./Icon";

type PhotoFrameProps = {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackHint: string;
  icon?: "child" | "school";
  className?: string;
  sizes?: string;
};

export function PhotoFrame({
  src,
  alt,
  fallbackTitle,
  fallbackHint,
  icon = "child",
  className = "",
  sizes = "(max-width: 1024px) 100vw, 50vw",
}: PhotoFrameProps) {
  const filePath = path.join(process.cwd(), "public", src);
  const exists = fs.existsSync(filePath);

  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-primary/10 bg-lightblue ${className}`}
    >
      {exists ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_20%_20%,#ffffff_0%,transparent_45%),radial-gradient(circle_at_85%_80%,#2FA8E6_0%,transparent_40%)] p-8 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-primary shadow-sm">
            <Icon name={icon} size={30} />
          </span>
          <p className="text-base font-bold text-navy">{fallbackTitle}</p>
          <p className="max-w-xs text-xs leading-relaxed text-ink/60">
            {fallbackHint}
          </p>
        </div>
      )}
    </div>
  );
}
