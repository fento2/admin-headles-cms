"use client";

import { GridImageElement, Image } from "@/lib/slate/slate";
import { Transforms } from "slate";
import { Button } from "@/components/ui/button";
import React, { useRef, useCallback } from "react";
import { fontSize, isInParagraph } from "../helper";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { nanoid } from "nanoid";
import { useSlateStatic, useSlateSelector } from "slate-react";
import { useArticleStore } from "@/lib/zustand/useArticleStore";
import { useUploadImages } from "@/features/editor/api/useUploadImage";

interface InsertGridImageButtonProps {
    children: React.ReactNode;
}

export const InsertGridImageButton = ({ children }: InsertGridImageButtonProps) => {
    const editor = useSlateStatic();
    const article = useArticleStore((state) => state.article);

    // ❗ responseImage tidak dipakai lagi
    const { handleUploadImages } = useUploadImages({
        articleId: article?.id || null
    });

    const isAllowed = useSlateSelector((ed) => {
        const sel = ed.selection;
        if (!sel) return false;
        return isInParagraph(ed, sel);
    });

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const insertGrid = useCallback((images: Image[]) => {
        const grid: GridImageElement = {
            id: nanoid(),
            type: "grid-image",
            image: images,
            objectFit: "cover",
            columns: 3,
            gap: "8px",
            children: [{ text: "", fontSize: fontSize[1].value }],
        };

        Transforms.insertNodes(editor, grid);

        Transforms.insertNodes(editor, {
            id: nanoid(),
            type: "paragraph",
            children: [{ text: "", fontSize: fontSize[1].value }],
        });
    }, [editor]);

    const handleOpenFile = (e: React.MouseEvent) => {
        e.preventDefault();

        if (!isAllowed) {
            alert("Grid hanya bisa dimasukkan di paragraph.");
            return;
        }

        fileInputRef.current?.click();
    };

    const handleOnChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!article?.id) return;

        const uploaded = await handleUploadImages(e, 10);

        if (!uploaded || uploaded.length === 0) {
            alert("Gagal upload atau file tidak valid.");
            return;
        }

        const images: Image[] = uploaded.map((img) => ({
            url: img.url,
            alt: img.alt,
            width: img.width || undefined,
            height: img.height || undefined
        }));

        insertGrid(images);

        e.target.value = "";
    };

    return (
        <>
            <input
                type="file"
                ref={fileInputRef}
                multiple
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
                <TooltipContent>Insert Grid Image</TooltipContent>
            </Tooltip>
        </>
    );
};
