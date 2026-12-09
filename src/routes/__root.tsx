import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import appCss from "../styles.css?url";
import responsiveCss from "../styles/responsive.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#FAF5EB" },
      { title: "The World of Chandan — A Digital Atelier" },
      {
        name: "description",
        content:
          "Chandan Mahapatra’s digital atelier. Explore thoughtful software, product engineering and research, built with curiosity in Odisha, India.",
      },
      { property: "og:title", content: "The World of Chandan — A Digital Atelier" },
      {
        property: "og:description",
        content:
          "Built with curiosity. Designed with intent. Software, research and product thinking by Chandan Mahapatra.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://dev-chandan-portfolio.vercel.app/og-atelier.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: responsiveCss },
      { rel: "icon", type: "image/svg+xml", href: "/assets/atelier/cm-symbol.svg" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: () => (
    <main className="error-page">
      <p className="eyebrow">A little off the map</p>
      <h1>This path is still unwritten.</h1>
      <Link to="/" className="button primary">
        Return to the atelier ↗
      </Link>
    </main>
  ),
  errorComponent: ({ reset }) => (
    <main className="error-page">
      <h1>A small detour.</h1>
      <p>This page couldn’t load. Please try again.</p>
      <button className="button primary" onClick={reset}>
        Try again
      </button>
      <a href="/" className="button">
        Go home
      </a>
    </main>
  ),
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Chandan Mahapatra",
              url: "https://dev-chandan-portfolio.vercel.app/",
              jobTitle: "Software Development & AI Intern",
              sameAs: [
                "https://github.com/im-chandanmahapatra",
                "https://www.linkedin.com/in/chandan-mahapatra",
              ],
            }),
          }}
        />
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
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
