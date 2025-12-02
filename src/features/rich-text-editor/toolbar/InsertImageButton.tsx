import { ImageElement } from "@/lib/slate/slate";
import { Transforms } from "slate";
import { Button } from "@/components/ui/button";
import React from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { nanoid } from "nanoid";
import { useSlateStatic, useSlateSelector } from "slate-react";
import { fontSize, isInParagraph } from "../helper";

interface InsertImageButtonProps {
    children: React.ReactNode;
}

export const InsertImageButton = ({ children }: InsertImageButtonProps) => {
    const editor = useSlateStatic();

    const isAllowed = useSlateSelector((ed) => {
        const sel = ed.selection;
        if (!sel) return false;
        return isInParagraph(ed, sel);
    });

    const insertImage = (url: string) => {
        const image: ImageElement = {
            id: nanoid(),
            type: "image",
            url,
            alt: "dummy",
            heightLevel: 1,
            children: [{ text: "", fontSize: fontSize[1].value }],
        };

        // Insert block image
        Transforms.insertNodes(editor, image);

        // Insert paragraph setelah image
        Transforms.insertNodes(editor, {
            id: nanoid(),
            type: "paragraph",
            children: [{ text: "", fontSize: fontSize[1].value }],
        });
    };

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();

        if (!isAllowed) {
            alert("Gambar hanya bisa dimasukkan ketika cursor berada di paragraph.");
            return;
        }

        const url = prompt("Image URL:");
        if (url) insertImage(url);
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
            <TooltipContent>Image</TooltipContent>
        </Tooltip>
    );
};
