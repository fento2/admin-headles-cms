"use client";

import { Image, ImageElement } from "@/lib/slate/slate";
import { Transforms } from "slate";
import { Button } from "@/components/ui/button";
import React, { useRef, useCallback } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { nanoid } from "nanoid";
import { useSlateStatic, useSlateSelector } from "slate-react";
import { fontSize, isInParagraph } from "../helper";
import { useUploadImages } from "@/features/editor/api/useUploadImage";
import { useArticleStore } from "@/lib/zustand/useArticleStore";

interface InsertImageButtonProps {
    children: React.ReactNode;
}

export const InsertImageButton = ({ children }: InsertImageButtonProps) => {
    const editor = useSlateStatic();
    const article = useArticleStore((state) => state.article);

    const { handleUploadImages } = useUploadImages({
        articleId: article?.id || null,
    });

    const isAllowed = useSlateSelector((ed) => {
        const sel = ed.selection;
        if (!sel) return false;
        return isInParagraph(ed, sel);
    });

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const insertImage = useCallback(
        (url: string, alt: string, width?: number, height?: number) => {
            const img: Image = {
                url,
                alt,
                width,
                height
            }
            const ImageElement: ImageElement = {
                id: nanoid(),
                type: "image",
                image: img,
                heightLevel: 3,
                children: [{ text: "", fontSize: fontSize[1].value }],
            };

            Transforms.insertNodes(editor, ImageElement);

            // insert paragraph after image
            Transforms.insertNodes(editor, {
                id: nanoid(),
                type: "paragraph",
                children: [{ text: "", fontSize: fontSize[1].value }],
            });
        },
        [editor]
    );

    const handleOpenFile = (e: React.MouseEvent) => {
        e.preventDefault();

        if (!isAllowed) {
            alert("Gambar hanya bisa dimasukkan ketika cursor berada di paragraph.");
            return;
        }

        fileInputRef.current?.click();
    };

    const handleOnChange = async (e: React.ChangeEvent<HTMLInputElement>) => {

        const uploaded = await handleUploadImages(e, 1);

        if (!uploaded || uploaded.length === 0) return;

        uploaded.forEach((img) => {
            insertImage(img.url, img.alt, img.width || undefined, img.height || undefined);
        });

        e.target.value = "";
    };

    return (
        <>
            <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                className="hidden"
                onChange={handleOnChange}
            />

            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        onMouseDown={handleOpenFile}
                        size="icon"
                        variant="ghost"
                        disabled={!isAllowed}
                        className="rounded-none h-full"
                    >
                        {children}
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Insert Image</TooltipContent>
            </Tooltip>
        </>
    );
};
