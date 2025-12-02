import { GridImageElement, Images } from "@/lib/slate/slate";
import { Transforms } from "slate";
import { Button } from "@/components/ui/button";
import React from "react";
import { fontSize, isInParagraph } from "../helper";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { nanoid } from "nanoid";
import { useSlateStatic, useSlateSelector } from "slate-react";

interface InsertGridImageButtonProps {
    children: React.ReactNode;
}

export const InsertGridImageButton = ({ children }: InsertGridImageButtonProps) => {
    const editor = useSlateStatic();

    // Cek apakah cursor berada di paragraph
    const isAllowed = useSlateSelector((ed) => {
        const sel = ed.selection;
        if (!sel) return false;
        return isInParagraph(ed, sel);
    });

    const insertGrid = (image: Images[]) => {
        const grid: GridImageElement = {
            id: nanoid(),
            type: "grid-image",
            image,
            columns: 3,
            gap: "8px",
            children: [{ text: "", fontSize: fontSize[1].value }],
        };

        Transforms.insertNodes(editor, grid);

        // Tambah paragraph untuk caption / lanjut ngetik
        Transforms.insertNodes(editor, {
            id: nanoid(),
            type: "paragraph",
            children: [{ text: "Caption for this photos?", fontSize: fontSize[1].value }],
        });
    };

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        if (!isAllowed) return;

        const input = prompt("Masukkan URL gambar (pisahkan dengan koma atau enter):");
        if (!input) return;

        const urls = input
            .split(/[\n,]/)
            .map((u, i) => ({
                url: u.trim(),
                alt: `${i}`,
            }))
            .filter((u) => u.url.length > 0);

        if (urls.length > 0) insertGrid(urls as Images[]);
    };

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    onMouseDown={handleClick}
                    size="icon"
                    variant="ghost"
                    disabled={!isAllowed}
                    className="rounded-none h-full"
                >
                    {children}
                </Button>
            </TooltipTrigger>
            <TooltipContent>Grid Image</TooltipContent>
        </Tooltip>
    );
};
