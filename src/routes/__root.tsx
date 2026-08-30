import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AIChatWidget } from "@/components/ai/AIChatWidget";
import { SiteLoader } from "@/components/site/SiteLoader";
import { SiteAnalytics } from "@/components/site/SiteAnalytics";
import { PageTransition, ScrollProgress } from "@/components/site/Reveal";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center glass rounded-2xl p-10">
        <h1 className="text-7xl font-display font-bold text-gradient">404</h1>
        <p className="mt-4 text-muted-foreground">This page drifted off into space.</p>
        <a href="/" className="mt-6 inline-flex items-center rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-primary-foreground">Go home</a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "root" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center glass rounded-2xl p-10">
        <h1 className="text-xl font-semibold">Something crashed</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="mt-6 rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-primary-foreground">Retry</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Faraz Ahmed — Frontend & Full Stack Developer" },
      { name: "description", content: "Portfolio of Faraz Ahmed — React, Next.js and full-stack developer based in Karachi, Pakistan." },
      { name: "author", content: "Faraz Ahmed" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Faraz Ahmed — Frontend & Full Stack Developer" },
      { property: "og:description", content: "Premium portfolio: React, Next.js, TypeScript, Three.js." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "shortcut icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = pathname.startsWith("/admin") || pathname.startsWith("/auth");

  return (
    <QueryClientProvider client={queryClient}>
      {!isAdmin && <SiteLoader />}
      {!isAdmin && <SiteAnalytics />}
      {!isAdmin && <ScrollProgress />}
      {!isAdmin && <Navbar />}
      <main className={isAdmin ? "" : "pt-24"}>
        {isAdmin ? (
          <Outlet />
        ) : (
          <PageTransition routeKey={pathname}>
            <Outlet />
          </PageTransition>
        )}
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <AIChatWidget />}
      <Toaster position="top-right" theme="dark" richColors />
    </QueryClientProvider>
  );
}

