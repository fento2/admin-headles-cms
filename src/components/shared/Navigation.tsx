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
import { NewspaperIcon, FileIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useUserStore } from "@/lib/zustand/useStore";

const SIDEBAR_MENU = [
    { name: "Articles", href: "/", icon: <NewspaperIcon /> },
    { name: "Asset", href: "/asset", icon: <FileIcon /> },

];


type NavigationProps = {
    children: React.ReactNode
}


export const Navigation = ({ children }: NavigationProps) => {
    const { state, toggleSidebar, isMobile, openMobile, setOpenMobile } = useSidebar();
    const pathname = usePathname();

    const user = useUserStore((state) => state.user)

    useEffect(() => {

    }, [])

    return (
        <>

            < Sidebar variant="sidebar" collapsible="icon" >
                <SidebarHeader>
                    <div className={cn("flex items-center justify-between")}>
                        <span className={cn("text-xl font-bold", { hidden: state === "collapsed" })}>
                            {user.email}
                        </span>
                        <SidebarTrigger onClick={() => toggleSidebar()} />
                    </div>
                </SidebarHeader>
                <Separator />

                <SidebarContent>
                    <SidebarMenu>
                        {SIDEBAR_MENU.map((item, i) => (
                            <Link key={i} href={item.href}>
                                <div className="hover:bg-accent cursor-pointer">
                                    <SidebarMenuItem >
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
                                    <Separator />
                                </div>
                            </Link>

                        ))}
                    </SidebarMenu>
                </SidebarContent>
            </ Sidebar>
            {children}
        </>


    );
}
