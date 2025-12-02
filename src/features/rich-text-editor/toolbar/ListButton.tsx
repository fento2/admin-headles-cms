import React from "react";
import { useSlateStatic, useSlateSelector } from "slate-react";
import { Editor, Transforms } from "slate";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { nanoid } from "nanoid";

type ListButtonProps = {
    format: "ul" | "ol";
    children: React.ReactNode;
};

export const ListButton = ({ format, children }: ListButtonProps) => {
    const editor = useSlateStatic();

    // Dengan selector: hanya re-render kalau selection-nya berubah relevan
    const isActive = useSlateSelector(
        (ed) => {
            const selection = ed.selection;
            if (!selection) return false;

            const [match] = Editor.nodes(ed, {
                at: selection,
                match: (n) =>
                    !Editor.isEditor(n) &&
                    "type" in n &&
                    n.type === format,
            });

            return !!match;
        },
    );

    const toggleList = () => {
        if (!editor.selection) return;

        // Unwrap list yang sudah ada
        Transforms.unwrapNodes(editor, {
            match: (n) =>
                !Editor.isEditor(n) &&
                "type" in n &&
                (n.type === "ul" || n.type === "ol"),
            split: true,
        });

        // Reset ulang node list-item
        Transforms.setNodes(
            editor,
            { type: "paragraph" },
            {
                match: (n) =>
                    !Editor.isEditor(n) &&
                    "type" in n &&
                    n.type === "list-item",
            }
        );

        if (!isActive) {
            // Wrap list baru
            Transforms.wrapNodes(
                editor,
                { id: nanoid(), type: format, children: [] },
                { split: true }
            );

            // Semua paragraph jadi list-item
            Transforms.setNodes(
                editor,
                { type: "list-item" },
                {
                    match: (n) =>
                        !Editor.isEditor(n) &&
                        "type" in n &&
                        n.type === "paragraph",
                }
            );
        }
    };

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    onMouseDown={(e) => {
                        e.preventDefault();
                        toggleList();
                    }}
                    size="icon"
                    variant="ghost"
                    className={`rounded-none h-full ${isActive ? "bg-gray-300 hover:bg-gray-300" : ""
                        }`}
                >
                    {children}
                </Button>
            </TooltipTrigger>
            <TooltipContent>List {format}</TooltipContent>
        </Tooltip>
    );
};
