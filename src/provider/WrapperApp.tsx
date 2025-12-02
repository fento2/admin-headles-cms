"use client"
import { Navigation } from "@/components/shared/Navigation";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useKeepLogin } from "@/features/sign-in/useKeepLogin";
import { usePathname } from "next/navigation";
import React from "react";

type WrapperAppProps = {
    children: React.ReactNode
};

const WrapperApp = ({ children }: WrapperAppProps) => {
    useKeepLogin();
    const pathname = usePathname()

    const shouldHide = ["/rich-text-editor", "/sign-in"]
    const hideOn = shouldHide.some((v) => v == pathname)
    return (
        <>

            {hideOn ?
                <>
                    {children}

                </>
                :
                <>
                    <SidebarProvider>

                        <Navigation>{children}</Navigation>

                    </SidebarProvider>
                </>
            }

        </>

    );
}

export default WrapperApp