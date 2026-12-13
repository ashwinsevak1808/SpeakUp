import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Logo } from "@/components/Navbar";
import { FREE_UNTIL_LABEL } from "@/lib/access";

/** Log in / register / password pages: the website's bold green look, so the jump from the home page feels seamless. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[1fr_1fr] lg:gap-6 lg:p-4">
      {/* Desktop: big green panel */}
      <aside className="relative hidden overflow-hidden rounded-[2.5rem] bg-brand-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <span aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-800" />
        <span aria-hidden className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-brand-800/70" />
        <div className="relative"><Logo light /></div>

        <div className="relative">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-brand-100"><span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />Free until {FREE_UNTIL_LABEL}</p>
          <h2 className="max-w-md font-display text-5xl font-extrabold leading-[1.02] tracking-[-0.035em] xl:text-6xl">Your English glow-up starts here.</h2>

          {/* Sticker cards */}
          <div className="mt-10 flex flex-col items-start gap-3" aria-hidden>
            {[["Myself Rahul.", "My name is Rahul.", "-rotate-2"], ["She is engineer.", "She is an engineer.", "rotate-1 ml-10"]].map(([bad, good, r]) => (
              <div key={bad} className={`rounded-2xl bg-white px-4 py-3 text-brand-950 shadow-xl ${r}`}>
                <p className="text-xs font-semibold text-muted line-through">{bad}</p>
                <p className="flex items-center gap-1.5 font-bold"><span className="grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>{good}</p>
              </div>
            ))}
          </div>
        </div>

        <ul className="relative flex flex-wrap gap-2 text-sm font-semibold">
          {["One short lesson a day", "Speaking checks", "Live classes on Meet"].map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5"><ArrowRight className="h-3.5 w-3.5 text-brand-400" />{t}</li>
          ))}
        </ul>
      </aside>

      {/* Form side */}
      <div className="flex min-h-screen flex-col px-5 pb-[calc(24px+env(safe-area-inset-bottom))] pt-5 sm:px-10 lg:min-h-0 lg:justify-center lg:py-10">
        <div className="flex items-center justify-between lg:hidden">
          <Logo />
          <Link href="/" className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-muted hover:bg-brand-50"><ArrowLeft className="h-4 w-4" />Home</Link>
        </div>
        <div className="mx-auto my-auto w-full max-w-md py-10 lg:my-0">
          {children}
          <p className="mt-8 rounded-2xl bg-brand-50 p-4 text-sm leading-relaxed text-brand-800">
            Your progress is saved to your account, so you can continue on any phone or computer.
          </p>
          <Link href="/" className="mt-6 hidden items-center gap-1 text-sm font-semibold text-muted hover:text-brand-800 lg:inline-flex"><ArrowLeft className="h-4 w-4" />Back to website</Link>
        </div>
      </div>
    </div>
  );
}
