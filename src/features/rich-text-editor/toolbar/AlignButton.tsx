import { Button } from "@/components/ui/button";
import { PropertyElement } from "@/lib/slate/slate";
import { Editor, Transforms } from "slate";
import { useSlateSelector } from "slate-react";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { CustomEditor } from "../types";

interface AlignButtonProps {
    align: PropertyElement['align'];
    children: React.ReactNode;
}

export const AlignButton = ({ align, children }: AlignButtonProps) => {

    const editor = useSlateSelector(e => e) as CustomEditor;

    const isActive = useSlateSelector((editor) => {
        const [match] = Editor.nodes(editor, {
            match: (node) =>
                !Editor.isEditor(node) &&
                'type' in node &&
                ['paragraph', 'ul', 'ol', 'quote'].includes(node.type),
        });

        return match ? (match[0] as PropertyElement).align === align : false;
    });

    const toggleAlign = () => {
        if (!editor.selection) return;

        Transforms.setNodes(
            editor,
            { align },
            {
                match: (node) =>
                    !Editor.isEditor(node) &&
                    'type' in node &&
                    ['paragraph', 'ul', 'ol', 'quote'].includes(node.type),
            }
        );
    };

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    onMouseDown={(e) => {
                        e.preventDefault();
                        toggleAlign();
                    }}
                    size="icon"
                    variant="ghost"
                    className={`rounded-none h-full ${isActive ? "bg-gray-300 hover:bg-gray-300" : ""}`}
                >
                    {children}
                </Button>
            </TooltipTrigger>
            <TooltipContent>{align}</TooltipContent>
        </Tooltip>
    );
};
