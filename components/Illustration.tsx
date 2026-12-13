import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

/**
 * A picture from /public/illustrations/<name>.(jpg|webp|png) (prompts in IMAGE-PROMPTS.md).
 * Photos (.jpg / .webp) fill the frame; a .png is shown whole. A photo wins over a .png of the same name.
 * Until a file exists, a calm green tile with an icon stands in, so the page never looks broken.
 */
export function Illustration({ name, icon, alt = "", className, priority }: { name: string; icon: string; alt?: string; className?: string; priority?: boolean }) {
  const ext = ["jpg", "webp", "png"].find((e) => fs.existsSync(path.join(process.cwd(), "public", "illustrations", `${name}.${e}`)));
  const has = !!ext;
  return (
    <div className={cn("relative overflow-hidden rounded-xl bg-brand-50", className)}>
      {has ? (
        <Image src={`/illustrations/${name}.${ext}`} alt={alt} fill sizes="(min-width: 1024px) 40vw, 90vw" priority={priority} className={ext === "png" ? "object-contain" : "object-cover"} />
      ) : (
        <div className="absolute inset-0 grid place-items-center" aria-hidden>
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-brand-600 shadow-sm"><Icon name={icon} className="h-8 w-8" /></span>
        </div>
      )}
    </div>
  );
}
