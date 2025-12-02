import { ReactEditor, useSlate, useSlateSelector } from "slate-react";
import { CustomEditor } from "../types";
import { Editor } from "slate";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { fontSize } from "../helper";


export const FontSize = () => {
    const editor = useSlate() as CustomEditor;

    const currentSize = useSlateSelector(() => {
        const marks = Editor.marks(editor);
        return marks?.fontSize || "";
    });

    const setFontSize = (size: string) => {
        if (!editor.selection) return;

        Editor.addMark(editor, "fontSize", size);
        ReactEditor.focus(editor);
    };

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <select
                    value={currentSize}
                    onChange={(e) => setFontSize(e.target.value)}
                    className=""
                >
                    <option disabled value="">
                        Font Size
                    </option>
                    {fontSize.map((size) => (
                        <option key={size.value} value={size.value}>
                            {size.name}
                        </option>
                    ))}
                </select>
            </TooltipTrigger>
            <TooltipContent>
                Font Size
            </TooltipContent>
        </Tooltip>
    );
};
