"use client";
import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarTrigger,
    useSidebar,
} from "@/components/ui/sidebar";
import { NewspaperIcon, TagIcon, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import React from "react";
import Link from "next/link";
import { useUserStore } from "@/lib/zustand/useStore";
import { usePathname } from "next/navigation";

const SIDEBAR_MENU = [
    { name: "Articles", href: "/articles", icon: <NewspaperIcon /> },
    { name: "Categories", href: "/categories", icon: <TagIcon /> },
    { name: "Calendar", href: "/calendar", icon: <Calendar /> },
];


type NavigationProps = {
    children: React.ReactNode
}


export const Navigation = ({ children }: NavigationProps) => {
    const { state, toggleSidebar, isMobile, openMobile, setOpenMobile } = useSidebar();

    const user = useUserStore((state) => state.user)
    const pathname = usePathname()
    return (
        <>

            < Sidebar variant="sidebar" collapsible="icon"  >
                <SidebarHeader>
                    <div className={cn("flex items-center justify-between")}>
                        <span className={cn("text-xl font-bold", { hidden: state === "collapsed" })}>
                            {user.email}
                        </span>
                        <SidebarTrigger />
                    </div>
                </SidebarHeader>
                <Separator />

                <SidebarContent>
                    <SidebarMenu className="-space-y-1">
                        {SIDEBAR_MENU.map((item, i) => (
                            <Link key={i} href={item.href} onClick={() => {
                                setOpenMobile(!openMobile)
                            }}>
                                <div className={cn("cursor-pointer hover:bg-gray-300", { "bg-gray-300": pathname.includes(item.href) })}>
                                    <SidebarMenuItem className="">
                                        <div className="flex items-center gap-2 pl-2 py-3">

                                            {item.icon}

                                            <span
                                                className={cn("text-lg font-semibold transition-all duration-200", {
                                                    hidden: state === "collapsed",
                                                })}
                                            >
                                                {item.name}
                                            </span>
                                        </div>
                                    </SidebarMenuItem>
                                </div>
                                <Separator />
                            </Link>

                        ))}
                    </SidebarMenu>
                </SidebarContent>
            </ Sidebar>
            {children}
        </>


    );
}


export const Navbar = () => {
    const { state, toggleSidebar, isMobile, openMobile, setOpenMobile } = useSidebar();
    const user = useUserStore((state) => state.user);
    if (!isMobile) return null
    return (
        <>
            <nav className="w-full h-11 border fixed top-0 py-2 px-2 bg-background z-50 flex justify-between">
                <div className="flex justify-between">
                    <SidebarTrigger />
                </div>
                <span
                    className={cn("text-lg font-bold", {

                    })}
                >
                    {user.email}
                </span>
                <div>

                </div>

            </nav>
        </>
    )
}