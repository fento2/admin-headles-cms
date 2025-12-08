"use client"
import { Navbar, Navigation } from "@/components/shared/Navigation";
import { SidebarProvider, } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import React from "react";

type SidebarWrapperProps = {
    children: React.ReactNode
};

const SidebarWrapper = ({ children }: SidebarWrapperProps) => {

    const pathname = usePathname()

    const shouldShow = ["/", "/articles", "categories", "/calendar", "/categories"]
    const showOn = shouldShow.some((v) => v === pathname)
    return (
        <>

            {showOn ?
                <>
                    <SidebarProvider>

                        <Navigation>
                            <Navbar />
                            {children}
                        </Navigation>

                    </SidebarProvider>

                </>
                :
                <>
                    {children}

                </>
            }

        </>

    );
}

export default SidebarWrapper