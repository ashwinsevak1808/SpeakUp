import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

/**
 * A flat illustration from /public/illustrations/<name>.png (prompts in IMAGE-PROMPTS.md).
 * Until that file exists, a calm green tile with an icon stands in, so the page never looks broken.
 * Drop the PNG in with the same name and the site picks it up on the next build.
 */
export function Illustration({ name, icon, alt = "", className, priority }: { name: string; icon: string; alt?: string; className?: string; priority?: boolean }) {
  const file = path.join(process.cwd(), "public", "illustrations", `${name}.png`);
  const has = fs.existsSync(file);
  return (
    <div className={cn("relative overflow-hidden rounded-xl bg-brand-50", className)}>
      {has ? (
        <Image src={`/illustrations/${name}.png`} alt={alt} fill sizes="(min-width: 1024px) 40vw, 90vw" priority={priority} className="object-contain" />
      ) : (
        <div className="absolute inset-0 grid place-items-center" aria-hidden>
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-brand-600 shadow-sm"><Icon name={icon} className="h-8 w-8" /></span>
        </div>
      )}
    </div>
  );
}
