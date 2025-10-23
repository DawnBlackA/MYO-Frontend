"use client";

import type { NavbarProps } from "@heroui/react";

import React from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
  Link,
  Button,
} from "@heroui/react";
import { cn } from "@heroui/react";
import { usePathname } from "next/navigation";

import { AcmeIcon } from "./acme";
import { siteConfig } from "@/config/site";
import { Connect } from "./connect";

export default function Component(props: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const pathname = usePathname();

  return (
    <Navbar
      {...props}
      isBordered
      classNames={{
        base: cn("border-default-100", {
          "bg-default-200/50 dark:bg-default-100/50": isMenuOpen,
        }),
        wrapper: "w-full justify-center bg-transparent",
        item: "hidden md:flex",
      }}
      height="60px"
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
    >
      <NavbarMenuToggle className="text-default-400 md:hidden" />

      <NavbarBrand>
        <div className="bg-foreground text-background rounded-full">
          <AcmeIcon size={34} />
        </div>
        <span className="ml-2 font-medium">ACME</span>
      </NavbarBrand>
      <NavbarContent
        className="border-small border-default-200/20 bg-background/60 shadow-medium dark:bg-default-100/50 hidden h-11 gap-4 rounded-full px-4 backdrop-blur-md backdrop-saturate-150 md:flex"
        justify="center"
      >
        {siteConfig.navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname?.startsWith(item.href));

          return (
            <NavbarItem key={item.href} isActive={isActive}>
              <Link
                className={cn(
                  "transition-colors",
                  isActive ? "text-foreground font-medium" : "text-default-500",
                )}
                href={item.href}
                size="sm"
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            </NavbarItem>
          );
        })}
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarItem className="ml-2 h-11 flex items-center gap-2">
          <Connect />
        </NavbarItem>
      </NavbarContent>
      <NavbarMenu
        className="bg-default-200/50 shadow-medium dark:bg-default-100/50 top-[calc(var(--navbar-height)-1px)] max-h-[70vh] pt-6 backdrop-blur-md backdrop-saturate-150"
        motionProps={{
          initial: { opacity: 0, y: -20 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -20 },
          transition: {
            ease: "easeInOut",
            duration: 0.2,
          },
        }}
      >
        {siteConfig.navMenuItems.map((item, index) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname?.startsWith(item.href));

          return (
            <NavbarMenuItem key={`${item.label}-${index}`}>
              <Link
                className={cn(
                  "w-full transition-colors",
                  isActive ? "text-foreground font-medium" : "text-default-500",
                )}
                href={item.href}
                size="md"
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            </NavbarMenuItem>
          );
        })}
      </NavbarMenu>
    </Navbar>
  );
}
