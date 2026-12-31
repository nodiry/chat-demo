import { Github } from "lucide-react";
import type { ReactNode } from "react";
import { COOKED } from "@/kitchen";
import type { Lang } from "@/lang";
import { LangMenu } from "./LangMenu";
import { APP, COMPANY, COMPANY_URL, LOGO, REPO } from "@/brand";

const link =
  "flex items-center gap-1.5 rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground";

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
      <a href="/" className="flex min-w-0 items-center gap-2">
        <img src={LOGO} alt="" className="size-7 shrink-0" />
        <span className="truncate text-sm font-bold tracking-tight">
          {COMPANY ? (
            <>
              {COMPANY} <span className="font-medium text-muted-foreground">{APP}</span>
            </>
          ) : (
            APP
          )}
        </span>
      </a>
      <nav className="flex shrink-0 items-center text-xs">
        {children}
        <LangMenu lang={lang} setLang={setLang} />
        {REPO && (
          <a href={REPO} target="_blank" rel="noreferrer" className={link}>
            <Github className="size-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        )}
        {COMPANY_URL && (
          <a href={COMPANY_URL} className={link}>
            {new URL(COMPANY_URL).host}
          </a>
        )}
      </nav>
    </header>
  );
}

export function Cooked({ lang }: { lang: Lang }) {
  const [before, after] = COOKED[lang];
  if (!COMPANY) return null;
  return (
    <p>
      {before}
      {COMPANY_URL ? (
        <a href={COMPANY_URL} className="text-foreground underline underline-offset-4">
          {COMPANY}
        </a>
      ) : (
        COMPANY
      )}
      {after}
    </p>
  );
}
