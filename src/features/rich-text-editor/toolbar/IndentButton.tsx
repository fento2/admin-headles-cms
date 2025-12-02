import React from "react";
import { useSlateSelector } from "slate-react";
import { Editor, Transforms } from "slate";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { PropertyElement } from "@/lib/slate/slate";
import { CustomEditor } from "../types";

interface IndentButtonProps {
    step?: number;
    type: "increment" | "decrement";
    children: React.ReactNode;
}

export const IndentButton = ({ step = 1, type, children }: IndentButtonProps) => {

    // Selector ambil editor instance (stabil & tidak bikin rerender berlebihan)
    const editor = useSlateSelector((e) => e as CustomEditor);

    // Selector hanya ambil indent dari node aktif → efisien
    const currentIndent = useSlateSelector((ed) => {
        const [match] = Editor.nodes(ed, {
            match: (node) =>
                !Editor.isEditor(node) &&
                "type" in node &&
                ["paragraph", "ul", "ol", "quote"].includes(node.type),
        });

        return match ? ((match[0] as PropertyElement).indent || 0) : 0;
    });

    const handleIndent = () => {
        if (!editor.selection) return;

        const newIndent = type === "increment"
            ? currentIndent + step
            : currentIndent - step;

        if (newIndent < 0 || newIndent > 5) return;

        Transforms.setNodes(
            editor,
            { indent: newIndent } as Partial<PropertyElement>,
            {
                match: (node) =>
                    !Editor.isEditor(node) &&
                    "type" in node &&
                    ["paragraph", "ul", "ol", "quote"].includes(node.type),
            }
        );
    };

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    onMouseDown={(e) => {
                        e.preventDefault();
                        handleIndent();
                    }}
                    size="icon"
                    variant="ghost"
                    className="rounded-none h-full"
                >
                    {children}
                </Button>
            </TooltipTrigger>

            <TooltipContent>
                Indent {type}
            </TooltipContent>
        </Tooltip>
    );
};
