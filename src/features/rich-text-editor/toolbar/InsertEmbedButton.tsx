import { Transforms } from "slate";
import { Button } from "@/components/ui/button";
import { EmbedElement } from "@/lib/slate/slate";
import { fontSize, isInParagraph } from "../helper";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { nanoid } from "nanoid";
import { useSlateStatic, useSlateSelector } from "slate-react";

interface InsertEmbedButtonProps {
    children: React.ReactNode;
}

export const InsertEmbedButton = ({ children }: InsertEmbedButtonProps) => {
    const editor = useSlateStatic();

    // cek kalau cursor berada di paragraph
    const isAllowed = useSlateSelector((ed) => {
        const sel = ed.selection;
        if (!sel) return false;
        return isInParagraph(ed, sel);
    });

    const insertEmbed = (url: string) => {
        const embed: EmbedElement = {
            id: nanoid(),
            type: "embed",
            url,
            children: [{ text: "", fontSize: fontSize[1].value }],
        };

        Transforms.insertNodes(editor, embed);

        // auto paragraph setelah embed
        Transforms.insertNodes(editor, {
            type: "paragraph",
            id: nanoid(),
            children: [{ text: "", fontSize: fontSize[1].value }],
        });
    };

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        if (!isAllowed) return;

        const url = prompt("Embed URL:");
        if (url) insertEmbed(url);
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
            <TooltipContent>Embed</TooltipContent>
        </Tooltip>
    );
};
