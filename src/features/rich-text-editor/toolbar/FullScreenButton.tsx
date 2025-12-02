"use client"
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Maximize, MinimizeIcon, } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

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
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    variant="outline"
                    className="rounded-none hover:bg-gray-300 h-full"
                    onClick={toggleFullscreen}
                >
                    {isFullscreen ? <MinimizeIcon /> : <Maximize />}
                </Button>
            </TooltipTrigger>
            <TooltipContent>
                {isFullscreen ? 'Minimize' : "Fullscreen"}
            </TooltipContent>
        </Tooltip>

    );
};
