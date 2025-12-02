import { Editor, Transforms, Range } from "slate";
import { useSlateStatic, useSlateSelector } from "slate-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { nanoid } from "nanoid";

import { LinkElement } from "@/lib/slate/slate";
import { fontSize, isInParagraph } from "../helper";

interface InsertLinkButtonProps {
    children: React.ReactNode;
}

export const InsertLinkButton = ({ children }: InsertLinkButtonProps) => {
    const editor = useSlateStatic();

    const isInsideLink = useSlateSelector(
        (ed) => {
            const sel = ed.selection;
            if (!sel) return false;

            const [match] = Editor.nodes(ed, {
                at: sel,
                match: (n) =>
                    !Editor.isEditor(n) &&
                    "type" in n &&
                    n.type === "link",
            });

            return !!match;
        },

    );

    const isAllowed = useSlateSelector(
        (ed) => isInParagraph(ed, ed.selection),

    );

    const unwrapLink = () => {
        Transforms.unwrapNodes(editor, {
            match: (n) =>
                !Editor.isEditor(n) &&
                "type" in n &&
                n.type === "link",
        });
    };

    const insertLink = (url: string) => {
        if (!editor.selection) return;

        const isCollapsed = Range.isCollapsed(editor.selection);

        const linkNode: LinkElement = {
            id: nanoid(),
            type: "link",
            url,
            children: [
                {
                    text: isCollapsed ? url : "",
                    fontSize: fontSize[1].value,
                },
            ],
        };

        if (!isCollapsed) {
            Transforms.wrapNodes(editor, linkNode, { split: true });
        } else {
            Transforms.insertNodes(editor, linkNode);

            // Buat cursor keluar dari link
            const after = Editor.after(editor, editor.selection.focus);
            if (after) {
                Transforms.splitNodes(editor, { at: after });
                Transforms.insertNodes(editor, {
                    text: "",
                    fontSize: fontSize[1].value,
                });
                const nextPos = Editor.after(editor, editor.selection.focus);
                if (nextPos) Transforms.select(editor, nextPos);
            }
        }
    };

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        if (isInsideLink) {
            unwrapLink();
            return;
        }

        if (!isAllowed) return;

        const url = window.prompt("Enter the URL:");
        if (!url) return;

        insertLink(url);
    };

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    onMouseDown={handleClick}
                    size="icon"
                    variant="ghost"
                    className={`rounded-none h-full ${isInsideLink ? "bg-gray-300" : ""}`}
                    disabled={!isAllowed && !isInsideLink}
                >
                    {children}
                </Button>
            </TooltipTrigger>
            <TooltipContent>
                {isInsideLink ? "Remove Link" : "Insert Link"}
            </TooltipContent>
        </Tooltip>
    );
};
