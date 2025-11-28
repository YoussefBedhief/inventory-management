"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import {
  IconBox,
  IconBuildingWarehouse,
  IconDashboard,
  IconHelpCircle,
  IconPackage,
  IconSearch,
  IconSettings,
  IconShoppingCart,
  IconTruck,
  IconUsers,
} from "@tabler/icons-react";

import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// Données du menu adaptées à une app d’inventaire
const data = {
  user: {
    name: "Jean Dupont",
    email: "jean@entreprise.com",
    avatar: "/avatars/jean.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: IconDashboard,
    },
    {
      title: "Inventaire",
      url: "/inventory",
      icon: IconBuildingWarehouse,
      isActive: true, // optionnel, pour mettre en surbrillance
    },
    {
      title: "Produits",
      url: "/products",
      icon: IconPackage,
    },
    {
      title: "Commandes",
      url: "/orders",
      icon: IconShoppingCart,
    },
    {
      title: "Fournisseurs",
      url: "/suppliers",
      icon: IconTruck,
    },
    {
      title: "Clients",
      url: "/customers",
      icon: IconUsers,
    },
  ],
  navSecondary: [
    {
      title: "Recherche",
      url: "/search",
      icon: IconSearch,
    },
    {
      title: "Paramètres",
      url: "/settings",
      icon: IconSettings,
    },
    {
      title: "Aide & Support",
      url: "/help",
      icon: IconHelpCircle,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild size="lg">
              <Link href="/dashboard">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <IconBox className="size-5" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">StockFlow</span>
                  <span className="text-xs text-muted-foreground">
                    Gestion d’inventaire
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {/* Menu principal */}
        <NavMain items={data.navMain} />

        {/* Menu secondaire en bas */}
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
