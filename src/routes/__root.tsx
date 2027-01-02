import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { Suspense, useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import headingFont from "../assets/fonts/manrope-latin-wght-normal.woff2?url";
import bodyFont from "../assets/fonts/inter-latin-wght-normal.woff2?url";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { NotFound } from "../components/NotFound";
import { NAV_LINKS, SITE } from "../lib/site-data";

// 404.html is prerendered inside the outlet's Suspense boundary, so the browser needs one too
function UnknownPage() {
  return (
    <Suspense>
      <NotFound />
    </Suspense>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="gradient-surface inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
          >
            Try again
          </button>
          <a
            href={import.meta.env.BASE_URL}
            className="inline-flex items-center justify-center rounded-xl border border-input bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

// Tells search engines which organization this site belongs to.
const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DRMC Youth Club",
  alternateName: "DRMCYC",
  url: __SITE_URL__,
  logo: `${__SITE_URL__}icon-512.png`,
  email: SITE.email,
  parentOrganization: { "@type": "CollegeOrUniversity", name: "Dhaka Residential Model College" },
  sameAs: [SITE.facebook, SITE.instagram],
};

const PAGES = ["/", ...NAV_LINKS.map((link) => link.to)];

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    // no trailing "/" in addresses (home is the exception)
    const path = (matches[matches.length - 1]?.pathname ?? "/").replace(/(.)\/$/, "$1");
    // unknown addresses match only the root, and get no canonical address
    const known = matches.length > 1 && PAGES.includes(path);
    const address = `${__SITE_URL__}${path.slice(1)}`;

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: matches.length > 1 ? "DRMC Youth Club" : "Page Not Found – DRMC Youth Club" },
        { name: "author", content: "Nasim Farhan" },
        { name: "theme-color", content: "#ffffff" },
        { name: "apple-mobile-web-app-title", content: "DRMCYC" },
        ...(known ? [{ property: "og:url", content: address }] : []),
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: `${__SITE_URL__}og.png` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:image", content: `${__SITE_URL__}og.png` },
      ],
      links: [
        // the two main fonts load early, so text does not visibly change font
        {
          rel: "preload",
          href: headingFont,
          as: "font",
          type: "font/woff2",
          crossOrigin: "anonymous",
        },
        {
          rel: "preload",
          href: bodyFont,
          as: "font",
          type: "font/woff2",
          crossOrigin: "anonymous",
        },
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.png`, type: "image/png" },
        { rel: "apple-touch-icon", href: `${import.meta.env.BASE_URL}apple-touch-icon.png` },
        { rel: "manifest", href: `${import.meta.env.BASE_URL}site.webmanifest` },
        ...(known ? [{ rel: "canonical", href: address }] : []),
      ],
      scripts: [
        // old "/about/" style links land on 404.html; send them to "/about" before the app starts
        {
          children: `if(/^${import.meta.env.BASE_URL.replace(/\//g, "\\/")}(${PAGES.filter(
            (page) => page !== "/",
          )
            .map((page) => page.slice(1))
            .join(
              "|",
            )})\\/$/.test(location.pathname))location.replace(location.pathname.slice(0,-1)+location.search+location.hash)`,
        },
        { type: "application/ld+json", children: JSON.stringify(ORGANIZATION) },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: UnknownPage,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const router = useRouter();

  // Load the other pages' code in the background so navigation does not wait for it.
  useEffect(() => {
    for (const { to } of NAV_LINKS) void router.preloadRoute({ to });
  }, [router]);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="content" tabIndex={-1} className="flex-1 outline-none">
          {/* Required: nested routes render here. */}
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
