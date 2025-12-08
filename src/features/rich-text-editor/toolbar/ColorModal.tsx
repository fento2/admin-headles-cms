import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { BaselineIcon, PaintBucket } from 'lucide-react';
import { Editor, Transforms } from 'slate';
import { useSlate, useSlateSelector } from 'slate-react';
import { presetColors } from '../helper';

export const ColorModal = () => {

    const editor = useSlate();

    const currentColor = useSlateSelector(() => {
        const marks = Editor.marks(editor);
        return marks?.color || "#000000";
    });

    const [customColor, setCustomColor] = useState(currentColor);

    const updateColor = (color: string) => {
        if (!editor.selection) return;

        const [nodeEntry] = Editor.nodes(editor, {
            match: (n) => typeof n === "object" && "type" in n,
            mode: "lowest",
        });

        const node = nodeEntry?.[0]


        const allowedTypes = ["quote", "link"];

        Transforms.setNodes(
            editor,
            { color },
            { match: (n) => typeof n === "object" && "type" in n && allowedTypes.includes(n.type) }
        );


        Editor.addMark(editor, "color", color);


        setCustomColor(color);
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    size="icon"
                    variant="ghost"
                    style={{ color: currentColor }}
                    className="h-full"
                >
                    <BaselineIcon style={{ color: currentColor }} />
                </Button>
            </PopoverTrigger>

            <PopoverContent className="flex justify-center">
                <div className="space-y-2">
                    {/* preset colors */}
                    <div className="flex gap-2">
                        {presetColors.map((c) => (
                            <button
                                key={c.value}
                                onClick={() => updateColor(c.value)}
                                className="w-8 h-8 rounded-full"
                                style={{ backgroundColor: c.value }}
                            />
                        ))}
                    </div>

                    {/* custom color picker */}
                    <div className="relative w-8 h-8">
                        <input
                            type="color"
                            value={customColor}
                            onChange={(e) => updateColor(e.target.value)}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />

                        <PaintBucket
                            style={{ color: currentColor }}
                            className="absolute inset-0 w-full h-full pointer-events-none"
                        />
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
};
