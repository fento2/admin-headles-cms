"use client"
import { Button } from "@/components/ui/button";
import { CustomEditor } from "../types";
import { Editor } from "slate";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useSlate, useSlateSelector } from "slate-react";
import { CustomText } from "@/lib/slate/slate";

type CustomMarks = Omit<CustomText, "text">;
type MarkFormat = keyof CustomMarks;

interface MarkButtonProps {
    format: MarkFormat
    children: React.ReactNode;
}


export const MarkButton = ({ format, children }: MarkButtonProps) => {
    const editor = useSlate() as CustomEditor;

    const isActive = useSlateSelector(() => {
        const marks = Editor.marks(editor) as CustomMarks;
        return marks?.[format] === true;
    });

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    onMouseDown={(e) => {
                        e.preventDefault();
                        toggleMark(editor, format);
                    }}
                    size="icon"
                    variant="ghost"
                    className={`rounded-none h-full ${isActive ? "bg-gray-300 hover:bg-gray-300" : ""}`}
                >
                    {children}
                </Button>
            </TooltipTrigger>
            <TooltipContent>{format}</TooltipContent>
        </Tooltip>
    );
};

export const toggleMark = (editor: CustomEditor, format: MarkFormat) => {
    const marks = Editor.marks(editor) as CustomMarks;
    const isActive = marks?.[format] === true;

    if (!editor.selection) return;

    if (isActive) Editor.removeMark(editor, format);
    else Editor.addMark(editor, format, true);
};
