"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { ModeToggle } from "./theme-toggler";

const routeTitles: Record<string, string> = {
  "/dashboard": "Tableau de bord",
  "/inventory": "Inventaire",
  "/products": "Produits",
  "/products/new": "Nouveau produit",
  "/orders": "Commandes",
  "/suppliers": "Fournisseurs",
  "/customers": "Clients",
  "/users": "Utilisateurs",
  "/settings": "Paramètres",
  "/help": "Aide & Support",
  "/inbox": "Boîte de réception",
};

function getPageTitle(pathname: string): string {
  if (routeTitles[pathname]) {
    return routeTitles[pathname];
  }

  const segments = pathname.split("/").filter(Boolean);
  const lastSegment = segments[segments.length - 1];

  if (!lastSegment) return "Tableau de bord";

  const specialWords: Record<string, string> = {
    new: "Nouveau",
    edit: "Modifier",
    add: "Ajouter",
    view: "Détail",
    profile: "Profil",
  };

  if (specialWords[lastSegment]) {
    const parent = segments[segments.length - 2];
    const parentTitle =
      routeTitles[`/${parent}`] ||
      parent.charAt(0).toUpperCase() + parent.slice(1);
    return `${specialWords[lastSegment]} ${parentTitle.toLowerCase()}`;
  }

  return lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1);
}

export function SiteHeader() {
  const pathname = usePathname();
  const title = getPageTitle(pathname);

  return (
    <header className="flex h-[var(--header-height)] shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex w-full items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-5" />
          <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
        </div>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <Button variant="ghost" size="sm" asChild className="hidden sm:flex">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
