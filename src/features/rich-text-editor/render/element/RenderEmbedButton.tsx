import { EmbedElement } from "@/lib/slate/slate";
import React from "react";
import { RenderElementProps } from "slate-react";


export const toEmbedURL = (url: string) => {
    // =====================
    // YouTube
    // =====================
    if (url.includes("youtube.com") || url.includes("youtu.be")) {
        // Ambil video ID dari link
        const videoId = url.includes("youtu.be")
            ? url.split("/").pop() // untuk short link youtu.be
            : new URL(url).searchParams.get("v"); // untuk youtube.com/watch?v=...

        // Return embed URL
        return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
    }

    // =====================
    // Vimeo
    // =====================
    if (url.includes("vimeo.com")) {
        const videoId = url.split("/").pop(); // Ambil video ID
        return videoId ? `https://player.vimeo.com/video/${videoId}` : url;
    }

    // =====================
    // Spotify
    // =====================
    if (url.includes("open.spotify.com")) {
        // Kalau belum ada /embed/, tambahkan supaya bisa embed
        if (!url.includes("/embed/")) {
            const parts = url.split("open.spotify.com/");
            return `https://open.spotify.com/embed/${parts[1].split("?")[0]}`;
        }
        return url;
    }

    // =====================
    // Instagram
    // =====================
    if (url.includes("instagram.com")) {
        // Tambahkan /embed kalau belum ada
        if (!url.includes("/embed")) {
            const parts = url.split("instagram.com/");
            return `https://www.instagram.com/${parts[1].split("?")[0]}/embed`;
        }
        return url;
    }

    // =====================
    // TikTok
    // =====================
    if (url.includes("tiktok.com")) {
        // Tambahkan /embed kalau belum ada
        if (!url.includes("/embed")) {
            const parts = url.split("tiktok.com/");
            return `https://www.tiktok.com/embed/${parts[1].split("?")[0]}`;
        }
        return url;
    }

    // =====================
    // Default fallback
    // =====================
    // Kalau link selain platform di atas, return URL original
    return false
};

type RenderEmbedElementProps = {
    element: EmbedElement
} & RenderElementProps
const RenderEmbedElementIner = ({ attributes, element, children }: RenderEmbedElementProps) => {

    const url = toEmbedURL(element.url)
    return (
        <div {...attributes} >
            <div className="relative w-full aspect-video">
                {url ? <iframe
                    src={url}
                    className="absolute top-0 left-0 w-full h-full"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-pictur"
                    allowFullScreen
                /> :
                    <div className="absolute top-0 left-0 w-full h-full border text-center items-center justify-center flex text-2xl">
                        Invalid Url
                    </div>
                }
            </div>
            {children}
        </div>
    );
};

export const RenderEmbedElement = React.memo(RenderEmbedElementIner)