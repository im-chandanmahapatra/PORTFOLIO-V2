import { createFileRoute } from "@tanstack/react-router";
import { Atelier } from "../components/atelier/Atelier";
export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://dev-chandan-portfolio.vercel.app/" }],
  }),
  component: Atelier,
});
