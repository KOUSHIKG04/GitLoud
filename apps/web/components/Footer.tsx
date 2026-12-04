"use client";

import Link, { useLinkStatus } from "next/link";
import { LoaderCircle, Mail } from "lucide-react";
import { AppLogo } from "@/components/icons/AppLogo";
import { HomeLink } from "@/components/HomeLink";

const currentYear = new Date().getFullYear();

const supportLinks = [
  { href: "/security-and-privacy", label: "Security and privacy" },
  { href: "/terms", label: "Terms of service" },
];

const linkClass =
  "text-sm text-muted-foreground transition-colors hover:text-foreground";

function TermsLinkStatus() {
  const { pending } = useLinkStatus();

  return (
    <output className="inline-flex size-4 items-center justify-center">
      {pending && (
        <>
          <LoaderCircle
            aria-hidden="true"
            className="size-4 motion-safe:animate-spin"
          />
          <span className="sr-only">Loading terms of service</span>
        </>
      )}
    </output>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="border-b border-border">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0 md:border-x md:border-border">
          <div className="space-y-4 p-6 sm:p-10 lg:px-12 md:col-span-2">
            <HomeLink className="inline-flex items-center gap-2.5">
              <AppLogo className="size-6 text-foreground" />
              <span className="font-[family-name:var(--font-manrope)] text-xl font-bold text-foreground">
                GitLoud
              </span>
            </HomeLink>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              Free and open source. GitLoud costs nothing to use and its code is
              public on GitHub.
            </p>
            <a
              href="mailto:koushikgdatta5@gmail.com"
              className="inline-flex items-center gap-2 text-sm text-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-4" aria-hidden="true" />
              koushikgdatta5@gmail.com
            </a>
          </div>

          <nav aria-label="Support" className="p-6 sm:p-10 lg:px-12">
            <h3 className="text-sm font-semibold text-foreground">Support</h3>
            <ul className="mt-4 space-y-3">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`inline-flex items-center gap-2 ${linkClass}`}
                  >
                    {link.label}
                    {link.href === "/terms" && <TermsLinkStatus />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-b border-border">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-5 text-xs text-muted-foreground sm:px-10 md:border-x md:border-border lg:px-12">
          <span>© {currentYear} GitLoud. All rights reserved.</span>
          <Link
            href="/feedback"
            className="shrink-0 transition-colors hover:text-foreground"
          >
            Send feedback
          </Link>
        </div>
      </div>

      <div className="overflow-hidden px-4 pt-10 pb-2">
        <div
          aria-hidden="true"
          className="-mb-6 bg-linear-to-b from-transparent/30 to-primary/40 bg-clip-text text-center font-mono text-[20vw] leading-[0.85] font-bold text-transparent md:text-[15vw]"
        >
          GitLoud
        </div>
      </div>
    </footer>
  );
}
