"use client"
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Maximize, MinimizeIcon, } from "lucide-react";

export const FullscreenButton = () => {
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };

        document.addEventListener("fullscreenchange", handleFullscreenChange);
        return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
    }, []);

    const toggleFullscreen = () => {
        const elem = document.documentElement;
        if (!document.fullscreenElement) {
            elem.requestFullscreen().catch((err) => {
                console.error("Fullscreen error:", err);
            });
        } else {
            document.exitFullscreen();
        }
    };

    return (
        <Button
            variant="outline"
            className="rounded-none hover:bg-gray-300 h-full"
            onClick={toggleFullscreen}
        >
            {isFullscreen ? <MinimizeIcon /> : <Maximize />}
        </Button>
    );
};
