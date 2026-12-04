"use client";

import Link from "next/link";
import useSWR from "swr";
import { useSearchParams } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

export interface SidebarCategory {
  slug: string;
  name: string;
  url: string;
}

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error(`Failed to load: ${res.status}`);
    return res.json();
  });

export function AppSidebar() {
  const active = useSearchParams().get("category");
 const { data: items, error, isLoading } = useSWR<SidebarCategory[]>(
  `${process.env.NEXT_PUBLIC_DUMYAPI_API_URL}/products/categories`,
  fetcher,
  { revalidateOnFocus: false },
);
    

  return (
    <Sidebar
      variant="floating"
      className="top-18 h-[calc(100svh-4.5rem)] p-4 **:data-[slot=sidebar-inner]:h-full"
    >
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Categories</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={!active}
                  render={<Link href="/product" />}
                >
                  All products
                </SidebarMenuButton>
              </SidebarMenuItem>

              {isLoading && (
                <p className="px-2 py-1 text-sm text-muted-foreground">
                  Loading...
                </p>
              )}

              {error && (
                <p className="px-2 py-1 text-sm text-destructive">
                  Failed to load categories
                </p>
              )}

              {items?.map((c) => (
                <SidebarMenuItem key={c.slug}>
                  <SidebarMenuButton
                    isActive={active === c.slug}
                    render={
                      <Link
                        href={`/product?category=${c.slug}`}
                        scroll={false}
                      />
                    }
                  >
                    {c.name}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}