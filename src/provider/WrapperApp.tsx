"use client"
import { useKeepLogin } from "@/features/sign-in/useKeepLogin";
import { useInterceptor } from "@/lib/axios/interceptors";

import React from "react";
import SidebarWrapper from "./SideBarWrapper";
import { Toaster } from "@/components/ui/sonner";

type WrapperAppProps = {
    children: React.ReactNode
};

const WrapperApp = ({ children }: WrapperAppProps) => {
    useInterceptor() // must on top
    useKeepLogin();


    return (
        <>
            <SidebarWrapper>
                <Toaster />
                {children}
            </SidebarWrapper>

        </>

    );
}

export default WrapperApp