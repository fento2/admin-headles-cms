import { useSlateStatic, useSlateSelector } from "slate-react";
import { Editor, Transforms } from "slate";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { isInParagraph } from "../helper";


interface InsertQuoteButtonProps {
    children: React.ReactNode;
}


export const InsertQuoteButton = ({ children }: InsertQuoteButtonProps) => {
    const editor = useSlateStatic()

    const { isActive, isAllowed } = useSlateSelector((ed) => {
        const selection = ed.selection;
        if (!selection) return { isActive: false, isAllowed: false };

        const [matchQuote] = Editor.nodes(ed, {
            at: selection,
            match: (n) =>
                !Editor.isEditor(n) &&
                typeof n === "object" &&
                "type" in n &&
                n.type === "quote",
        });

        const active = !!matchQuote;
        const allowed = active || isInParagraph(ed, selection);

        return { isActive: active, isAllowed: allowed };
    });


    const toggleQuote = () => {
        if (isActive) {
            Transforms.setNodes(
                editor,
                { type: "paragraph" },
                { match: (n) => !Editor.isEditor(n) && "type" in n }
            );
        } else {
            Transforms.setNodes(
                editor,
                { type: "quote" },
                { match: (n) => !Editor.isEditor(n) && "type" in n }
            );
        }
    };

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    onMouseDown={(e) => {
                        e.preventDefault();
                        if (!isAllowed) return;
                        toggleQuote();
                    }}
                    size="icon"
                    variant="ghost"
                    disabled={!isAllowed}
                    className={cn(
                        "rounded-none h-full",
                        isActive ? "bg-gray-300 hover:bg-gray-300" : ""
                    )}
                >
                    {children}
                </Button>
            </TooltipTrigger>
            <TooltipContent>Quote</TooltipContent>
        </Tooltip>
    );
};
