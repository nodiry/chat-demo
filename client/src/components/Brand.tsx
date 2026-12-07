import { Github } from "lucide-react";
import type { ReactNode } from "react";
import { COOKED, LANG_NAMES } from "@/kitchen";
import { LANGS, type Lang } from "@/lang";

const REPO = "https://github.com/nodiry/chat-demo";
const link =
  "flex items-center gap-1.5 rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground";

function LangSelect({
  lang,
  setLang,
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
}) {
  return (
    <select
      value={lang}
      onChange={(e) => setLang(e.target.value as Lang)}
      aria-label="Language"
      className={`${link} bg-transparent`}
    >
      {LANGS.map((l) => (
        <option key={l} value={l} className="bg-background text-foreground">
          {LANG_NAMES[l]}
        </option>
      ))}
    </select>
  );
}

export function TopBar({
  lang,
  setLang,
  children,
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
  children?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border/70 bg-background/90 px-4 backdrop-blur-sm">
      <a href="https://glasscube.uz" className="flex min-w-0 items-center gap-2">
        <img src="/favicon.png" alt="" className="size-7 shrink-0" />
        <span className="truncate text-sm font-bold tracking-tight">
          glasscube <span className="font-medium text-muted-foreground">Secure Chat</span>
        </span>
      </a>
      <nav className="flex shrink-0 items-center text-xs">
        {children}
        <LangSelect lang={lang} setLang={setLang} />
        <a href={REPO} target="_blank" rel="noreferrer" className={link}>
          <Github className="size-3.5" />
          <span className="hidden sm:inline">GitHub</span>
        </a>
        <a href="https://glasscube.uz" className={link}>
          glasscube.uz
        </a>
      </nav>
    </header>
  );
}

export function Cooked({ lang }: { lang: Lang }) {
  const [before, after] = COOKED[lang];
  return (
    <p>
      {before}
      <a
        href="https://github.com/nodiry"
        target="_blank"
        rel="noreferrer"
        className="text-foreground underline underline-offset-4"
      >
        Nodiry
      </a>
      {after}
    </p>
  );
}
