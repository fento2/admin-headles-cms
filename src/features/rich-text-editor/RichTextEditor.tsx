"use client";

import React, { useCallback, } from "react";
import { Descendant, Editor, Transforms } from "slate";
import { Slate, ReactEditor, Editable, RenderElementProps, RenderLeafProps } from "slate-react";
import { PropertyElement } from "@/lib/slate/slate";
import { nanoid } from "nanoid";
import { RenderElement } from "./render/RenderElement";
import { RenderLeaf } from "./render/RenderLeaf";
import { fontSize } from "./helper";


type RichTextEditorProps = {
    editor: ReactEditor;
    initialValue: Descendant[];
    onChange?: ((value: Descendant[]) => void) | undefined;
    toolBar: React.ReactNode
    readOnly: boolean

}

const RichTextEditor = ({ toolBar, initialValue, onChange, editor, readOnly: readonly, }: RichTextEditorProps) => {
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
                    {readonly ? null : toolBar}

                    <div className="w-full px-4">
                        <Editable
                            readOnly={readonly}
                            renderLeaf={renderLeaf}
                            renderElement={renderElement}
                            className="min-h-screen focus:outline-none max-w-4xl container mx-auto my-12 no-blue-select"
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

                </Slate>
            </div >
            {/* 
            <pre className="overflow-auto p-2 bg-gray-100">
                {JSON.stringify(initialValue, null, 2)}
            </pre> */}

        </div>
    );
}


export default RichTextEditor



