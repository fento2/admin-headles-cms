import { Button } from "@/components/ui/button";
import { Editor, Transforms } from "slate";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { fontSize } from "../helper";
import { useSlate } from "slate-react";
interface RemoveMarkButtonProps {
    children: React.ReactNode
}
export const RemoveMarkButton = ({ children }: RemoveMarkButtonProps) => {
    const editor = useSlate()
    const removeAllFormatting = () => {
        if (!editor.selection) return;

        // 1. Remove marks
        const marks = Editor.marks(editor);
        if (marks) {
            Object.keys(marks).forEach((mark) => {
                Editor.removeMark(editor, mark);
            });
        }

        // 2. Cek apakah lagi di dalam list-item
        const [listItemMatch] = Editor.nodes(editor, {
            match: n =>
                !Editor.isEditor(n) &&
                typeof n === "object" &&
                "type" in n &&
                n.type === "list-item",
        });

        if (listItemMatch) {
            // Unwrap list structure (ul/ol)
            Transforms.unwrapNodes(editor, {
                match: n =>
                    !Editor.isEditor(n) &&
                    typeof n === "object" &&
                    "type" in n &&
                    (n.type === "ul" || n.type === "ol"),
                split: true,
            });

            // Ubah list-item jadi paragraph
            Transforms.setNodes(
                editor,
                { type: "paragraph" },
                {
                    match: n =>
                        !Editor.isEditor(n) &&
                        typeof n === "object" &&
                        "type" in n &&
                        n.type === "list-item",
                }
            );
        }

        // 3. Pastikan node jadi paragraph + reset align + indent
        Transforms.setNodes(
            editor,
            {
                type: "paragraph",
                align: "left",
                indent: 0,
                fontSize: fontSize[1].value
            },
            { match: n => !Editor.isEditor(n) && typeof n === "object" && "type" in n }
        );
    };

    return (
        <Tooltip>
            <TooltipTrigger asChild>

                <Button
                    size="icon"
                    variant="ghost"
                    className="rounded-none h-full"
                    onMouseDown={e => {
                        e.preventDefault();
                        removeAllFormatting();
                    }}
                >
                    {children}
                </Button>
            </TooltipTrigger>
            <TooltipContent>
                Remove marker
            </TooltipContent>
        </Tooltip>

    );
};