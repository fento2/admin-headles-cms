"use client";
import { useState } from "react";
import { Transforms } from "slate";
import { ReactEditor, RenderElementProps, useSlateSelector } from "slate-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CustomEditor } from "../../types";
import { GridImageElement } from "@/lib/slate/slate";

type GridElementComponentProps = {
    element: GridImageElement;
} & RenderElementProps;

const columnOptions = [1, 2, 3, 4, 5, 6];
const gapOptions = ["0px", "4px", "8px", "12px", "16px"];
const objectFitOptions = ["cover", "contain"];

export const RenderGridImageElement = ({ element, attributes, children }: GridElementComponentProps) => {
    const editor = useSlateSelector((ed) => ed as CustomEditor);

    const node = useSlateSelector((ed) => {
        const imageNode = ed.children.find(
            (n): n is GridImageElement => "type" in n && n.type === "grid-image" && "id" in n
        );
        return imageNode?.id === element.id ? imageNode : element;
    });

    const [showSelector, setShowSelector] = useState(false);

    const setColumns = (columns: number) => {
        Transforms.setNodes(
            editor,
            { columns },
            { at: ReactEditor.findPath(editor, node) }
        );
    };

    const setGap = (gap: string) => {
        Transforms.setNodes(
            editor,
            { gap },
            { at: ReactEditor.findPath(editor, node) }
        );
    };

    const setObjectFit = (fit: "cover" | "contain") => {
        Transforms.setNodes(
            editor,
            { objectFit: fit },
            { at: ReactEditor.findPath(editor, node) }
        );
    };

    const removeGrid = () => {
        Transforms.removeNodes(editor, {
            at: ReactEditor.findPath(editor, node),
        });
    };

    return (
        <div {...attributes} className="relative" contentEditable={false}>
            <div
                className="grid cursor-pointer"
                style={{
                    gridTemplateColumns: `repeat(${node.columns}, 1fr)`,
                    gap: node.gap,
                }}
                onClick={() => setShowSelector(!showSelector)}
            >
                {node.image.map((img, i) => (
                    <div key={i} className="relative w-full aspect-square overflow-hidden">
                        {img.url && (
                            <Image
                                src={img.url}
                                alt={img.alt ?? ""}
                                fill
                                className={node.objectFit === "cover" ? "object-cover" : "object-contain"}
                            />
                        )}
                    </div>
                ))}
            </div>

            {showSelector && (
                <div className="absolute top-0 left-0 bg-white border shadow-md z-30 p-2 flex flex-col space-y-3">

                    {/* Columns */}
                    <div className="flex flex-col space-y-1">
                        <span className="font-semibold">Columns</span>
                        {columnOptions.map((col) => (
                            <Button
                                key={col}
                                variant="ghost"
                                size="sm"
                                onMouseDown={(e) => {
                                    e.preventDefault();
                                    setColumns(col);
                                }}
                            >
                                {col}
                            </Button>
                        ))}
                    </div>

                    {/* Gap */}
                    <div className="flex flex-col space-y-1">
                        <span className="font-semibold">Gap</span>
                        {gapOptions.map((gap) => (
                            <Button
                                key={gap}
                                variant="ghost"
                                size="sm"
                                onMouseDown={(e) => {
                                    e.preventDefault();
                                    setGap(gap);
                                }}
                            >
                                {gap}
                            </Button>
                        ))}
                    </div>

                    {/* Object Fit */}
                    <div className="flex flex-col space-y-1">
                        <span className="font-semibold">Object Fit</span>
                        {objectFitOptions.map((fit) => (
                            <Button
                                key={fit}
                                variant="ghost"
                                size="sm"
                                onMouseDown={(e) => {
                                    e.preventDefault();
                                    setObjectFit(fit as "cover" | "contain");
                                }}
                            >
                                {fit}
                            </Button>
                        ))}
                    </div>

                    {/* Remove button */}
                    <Button
                        size="sm"
                        variant="destructive"
                        onMouseDown={(e) => {
                            e.preventDefault();
                            removeGrid();
                        }}
                    >
                        Remove Grid
                    </Button>
                </div>
            )}

            {children}
        </div>
    );
};
