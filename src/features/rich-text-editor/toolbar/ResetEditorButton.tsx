import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { RotateCcw } from "lucide-react";

type ResetEditorButtonProps = {
    resetValue: () => void;
};

export const ResetEditorButton = ({ resetValue }: ResetEditorButtonProps) => {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    size="icon"
                    variant="destructive"
                    className="rounded-none hover:bg-gray-300 h-full"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        if (confirm("This action cannot be undone. Continue?")) {
                            resetValue();
                            document.location.reload();

                        }
                    }}
                >
                    <RotateCcw />
                </Button>
            </TooltipTrigger>

            <TooltipContent>Reset</TooltipContent>
        </Tooltip>
    );
};
