"use client";

import { Transforms } from "slate";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { EmblaCarouselElement, Image } from "@/lib/slate/slate";
import { nanoid } from "nanoid";
import { fontSize, isInParagraph } from "../helper";
import { useSlateSelector } from "slate-react";
import { useArticleStore } from "@/lib/zustand/useArticleStore";
import { useUploadImages } from "@/features/editor/api/useUploadImage";
import { useRef } from "react";

export const InsertCarouselButton = ({ children }: { children: React.ReactNode }) => {

    const editor = useSlateSelector((ed) => ed);
    const canInsert = useSlateSelector((ed) => isInParagraph(ed, ed.selection));

    const article = useArticleStore((state) => state.article);

    const { handleUploadImages } = useUploadImages({
        articleId: article?.id || null,
    });

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const insertCarousel = (images: Image[]) => {
        const carousel: EmblaCarouselElement = {
            id: nanoid(),
            type: "carousel",
            style: "default",
            images,
            children: [{ text: "", fontSize: fontSize[1].value }],
        };

        Transforms.insertNodes(editor, carousel);

        Transforms.insertNodes(editor, {
            id: nanoid(),
            type: "paragraph",
            children: [{ text: "", fontSize: fontSize[1].value }],
        });
    };

    const openPicker = () => {
        fileInputRef.current?.click();
    };

    const onFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!article?.id) return;

        const uploaded = await handleUploadImages(e, 10);

        if (!uploaded || uploaded.length === 0) {
            alert("Upload gagal atau tidak ada file valid.");
            return;
        }

        const images: Image[] = uploaded.map((img) => ({
            url: img.url,
            alt: img.alt,
            width: img.width || undefined,
            height: img.height || undefined
        }));

        insertCarousel(images);

        e.target.value = "";
    };

    return (
        <>
            <input
                type="file"
                accept="image/*"
                multiple
                hidden
                ref={fileInputRef}
                onChange={onFilesSelected}
            />

            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        onMouseDown={(e) => {
                            e.preventDefault();
                            openPicker();
                        }}
                        disabled={!canInsert}
                        size="icon"
                        variant="ghost"
                        className="rounded-none h-full"
                    >
                        {children}
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Insert Carousel</TooltipContent>
            </Tooltip>
        </>
    );
};
