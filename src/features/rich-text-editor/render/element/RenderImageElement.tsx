"use client";
import { useState } from "react";
import { Transforms } from "slate";
import { ReactEditor, RenderElementProps, useSlateStatic, useSlateSelector } from "slate-react";

import { heightLevelsImage } from "../../helper";
import Image from "next/image";
import { CustomEditor } from "../../types";
import { ImageElement } from "@/lib/slate/slate";
import { Button } from "@/components/ui/button";

type ImageElementComponentProps = {
    element: ImageElement;
    isEditor: boolean
} & RenderElementProps;

const objectFitOptions = ["object-cover", "object-contain"] as const;

export const ImageElementComponent = ({ element, attributes, children, isEditor = true }: ImageElementComponentProps) => {
    const editor = useSlateStatic() as CustomEditor;

    const node = useSlateSelector((ed) => {
        const imageNode = ed.children.find(
            (n): n is ImageElement => "type" in n && n.type === "image" && "id" in n
        );

        return imageNode?.id === element.id ? imageNode : element;
    });

    const [showHeightSelector, setShowHeightSelector] = useState(false);
    const [showObjectSelector, setShowObjectSelector] = useState(false);

    const levelIndex = node?.heightLevel ?? 0;
    const objectImage = node?.objectFit || "object-cover";

    const selectHeightLevel = (index: number) => {
        Transforms.setNodes(
            editor,
            { heightLevel: index },
            { at: ReactEditor.findPath(editor, element) }
        );
        setShowHeightSelector(false);
    };

    const selectObjectFit = (fit: typeof objectFitOptions[number]) => {
        Transforms.setNodes(
            editor,
            { objectFit: fit },
            { at: ReactEditor.findPath(editor, element) }
        );
        setShowObjectSelector(false);
    };

    const removeImage = () => {
        Transforms.removeNodes(editor, {
            at: ReactEditor.findPath(editor, node),
        });
    };

    return (
        <div {...attributes}>
            <div className="relative">
                <div
                    className={`relative w-full ${heightLevelsImage[levelIndex].value} cursor-pointer`}
                    onClick={() => {


                        if (isEditor) {

                            setShowHeightSelector(!showHeightSelector)
                        }
                    }
                    }
                >
                    <Image
                        src={node.url}
                        alt={node.alt}
                        fill
                        className={objectImage}
                    />
                </div>

                {showHeightSelector && (
                    <div className="absolute top-0 left-0 bg-white border shadow-md z-30 flex flex-col space-y-1 p-2">
                        {heightLevelsImage.map((lvl, i) => (
                            <Button
                                variant="ghost"
                                key={i}
                                onMouseDown={(e) => {
                                    e.preventDefault();
                                    selectHeightLevel(i);
                                }}
                            >
                                Level {lvl.level}
                            </Button>
                        ))}
                        <Button
                            variant="outline"
                            onMouseDown={(e) => {
                                e.preventDefault();
                                setShowObjectSelector(!showObjectSelector);
                            }}
                        >
                            Object Fit: {objectImage.replace("object-", "")}
                        </Button>

                        {/* Remove button */}
                        <Button
                            variant="destructive"
                            onMouseDown={(e) => {
                                e.preventDefault();
                                removeImage();
                            }}
                        >
                            Remove Image
                        </Button>
                    </div>
                )}

                {showObjectSelector && (
                    <div className="absolute top-0 left-33 ml-2 bg-white border shadow-md z-30 flex flex-col space-y-1 p-2">
                        {objectFitOptions.map((fit) => (
                            <Button
                                key={fit}
                                variant="ghost"
                                onMouseDown={(e) => {
                                    e.preventDefault();
                                    selectObjectFit(fit);
                                }}
                            >
                                {fit.replace("object-", "")}
                            </Button>
                        ))}
                    </div>
                )}
            </div>
            {children}
        </div>
    );
};
