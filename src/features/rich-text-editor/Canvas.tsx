"use client";

import { BaseEditor, Editor, Transforms } from "slate";
import { Editable, ReactEditor, } from "slate-react";
import { HistoryEditor } from "slate-history";
import 'react-resizable/css/styles.css';
import { RenderElement } from "./RenderElement";
import { RenderLeaf } from "./RenderLeaf";
import { PropertyElement } from "@/lib/slate/slate";


export type CustomEditor = BaseEditor & ReactEditor & HistoryEditor;

type CanvasProps = {
    editor: CustomEditor
}


const Canvas = ({ editor }: CanvasProps) => {

    return (

        <Editable
            renderLeaf={(props) => <RenderLeaf {...props} />}
            renderElement={(props) => <RenderElement {...props} editor={editor} />}
            className="p-4 min-h-screen focus:outline-none max-w-7xl container mx-auto border my-12"
            onKeyDown={(event) => {
                if (event.key === "Tab") {
                    event.preventDefault();

                    // ambil node paragraf saat ini
                    const [match] = Editor.nodes(editor, {
                        match: (n) => !Editor.isEditor(n) && 'type' in n && n.type === 'paragraph',
                    });

                    if (!match) return;

                    const currentIndent = (match[0] as PropertyElement).indent || 0;
                    const step = 10;
                    const newIndent = event.shiftKey
                        ? Math.max(currentIndent - step, 0)
                        : currentIndent + step;

                    Transforms.setNodes(
                        editor,
                        { indent: newIndent } as PropertyElement,
                        { match: (n) => n === match[0] }
                    );
                }
            }}
        />
    );
}

export default Canvas