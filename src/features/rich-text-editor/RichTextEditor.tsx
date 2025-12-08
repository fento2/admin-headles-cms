"use client";

import React, { useCallback, } from "react";
import { Descendant, Editor, Transforms } from "slate";
import { Slate, ReactEditor, Editable, RenderElementProps, RenderLeafProps } from "slate-react";
import { PropertyElement } from "@/lib/slate/slate";
import { nanoid } from "nanoid";
import { RenderElement } from "./render/RenderElement";
import { RenderLeaf } from "./render/RenderLeaf";
import { fontSize } from "./helper";
import { Separator } from "@/components/ui/separator";

type RichTextEditorProps = {
    editor: ReactEditor;
    initialValue: Descendant[];
    onChange?: ((value: Descendant[]) => void) | undefined;
    toolBar: React.ReactNode
    readOnly: boolean

    authorName: string
    publishedAt: Date | null

}

const RichTextEditor = ({ toolBar, initialValue, onChange, editor, readOnly, authorName, publishedAt }: RichTextEditorProps) => {
    const renderElement = useCallback(
        (props: RenderElementProps) => <RenderElement {...props} />,
        []
    )
    const renderLeaf = useCallback(
        (props: RenderLeafProps) => <RenderLeaf {...props} />,
        []
    )
    return (
        <div className="w-full space-y-4">
            <div>
                <Slate
                    editor={editor}
                    initialValue={initialValue}
                    onChange={onChange}
                >
                    {readOnly ? null : toolBar}

                    <div className="w-full overflow-hidden md:my-12 my-8">
                        <div className="max-w-4xl container mx-auto px-4 min-h-screen text-[10px] md:text-base space-y-4 md:space-y-8">

                            <div className="w-fit flex items-center h-6 justify-between gap-2 md:gap-4 text-slate-500 italic">

                                <div className="flex items-center gap-2">
                                    <span>By</span>
                                    <span className="font-medium">{authorName || "unknown"}</span>
                                </div>


                                <Separator orientation="vertical" />

                                <span>
                                    {publishedAt
                                        ? new Date(publishedAt).toLocaleDateString("en-GB", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                        })
                                        : "DRAFT"}
                                </span>
                            </div>
                            <Separator />

                            <Editable
                                readOnly={readOnly}
                                renderLeaf={renderLeaf}
                                renderElement={renderElement}
                                className="focus:outline-none no-blue-select"
                                onKeyDown={(event) => {
                                    if (event.key === "Tab") {
                                        event.preventDefault();


                                        const [match] = Editor.nodes(editor, {
                                            match: (n) =>
                                                !Editor.isEditor(n) &&
                                                'type' in n &&
                                                ['paragraph', 'ul', 'ol', 'quote'].includes(n.type)
                                        });

                                        if (!match) return;

                                        const currentIndent = (match[0] as PropertyElement).indent || 0;
                                        const step = 1;
                                        const newIndent = event.shiftKey
                                            ? Math.max(currentIndent - step, 0)
                                            : currentIndent + step;

                                        if (newIndent > 5) return

                                        Transforms.setNodes(
                                            editor,
                                            { indent: newIndent } as PropertyElement,
                                            { match: (n) => n === match[0] }
                                        );
                                    }
                                }}
                                onDoubleClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();

                                    // Ambil node terakhir
                                    const [lastNode, lastPath] = Editor.last(editor, []);
                                    if (!lastPath) return;

                                    // Set cursor ke akhir node terakhir
                                    const endPoint = Editor.end(editor, lastPath);
                                    Transforms.insertNodes(editor, {
                                        id: nanoid(),
                                        type: "paragraph",
                                        children: [{ text: "", fontSize: fontSize[1].value }],
                                        align: "left"
                                    });
                                    Transforms.select(editor, endPoint);
                                }}

                            />

                        </div>
                    </div>


                </Slate>
            </div >

            {/* <pre className="overflow-auto p-2 bg-gray-100">
                {JSON.stringify(initialValue, null, 2)}
            </pre> */}

        </div>
    );
}


export default RichTextEditor



