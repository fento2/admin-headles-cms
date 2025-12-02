"use client"
import { withIsVoid, withLinks, withUniqueIds } from "@/features/rich-text-editor/helper";
import { RenderElement } from "@/features/rich-text-editor/render/RenderElement";
import { RenderLeaf } from "@/features/rich-text-editor/render/RenderLeaf";
import SlateRenderer from "@/features/rich-text-editor/SlateRenderer";
import RenderToolbar from "@/features/rich-text-editor/toolbar/RenderToolbar.tsx";
import { CustomEditor } from "@/features/rich-text-editor/types";
import { useCheckModeEditor } from "@/features/rich-text-editor/useCheckModeEditor";
import { useRichTextStore } from "@/lib/zustand/useRichTextStore";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createEditor, Descendant } from "slate";
import { withHistory } from "slate-history";
import { Editable, RenderElementProps, RenderLeafProps, Slate, withReact } from "slate-react";

const RichTextEditor = dynamic(() => import("@/features/rich-text-editor/RichTextEditor"), {
    ssr: false,
});

type ModeEditorType = "editor" | "view"
const Page = () => {

    const searchParams = useSearchParams()
    const { modeEditor } = useCheckModeEditor()

    const editor = useMemo(
        () =>
            withIsVoid(
                withUniqueIds(
                    withHistory(
                        withLinks(
                            withReact(createEditor())
                        )
                    ))) as CustomEditor,
        []
    );

    const value = useRichTextStore((state) => state.value)
    const setValue = useRichTextStore((state) => state.setValue)

    const onEditorValueChange = useCallback(
        (newValue: Descendant[]) => {
            const isAstChange = editor.operations.some((op) => op.type !== "set_selection");
            if (isAstChange) {
                setValue(newValue);

            }
        },
        [editor.operations, setValue]
    );

    const renderElement = useCallback(
        (props: RenderElementProps) => <RenderElement {...props} />,
        []
    )
    const renderLeaf = useCallback(
        (props: RenderLeafProps) => <RenderLeaf {...props} />,
        []
    )

    const [viewValue, setViewValue] = useState(value);

    useEffect(() => {
        setViewValue(value)
    }, [value])



    return (
        <>

            <section className="w-full font-serif overflow-hidden">

                <div className="relative w-full h-[60vh]">
                    <Image
                        src={'https://images.pexels.com/photos/20902678/pexels-photo-20902678.jpeg'}
                        fill
                        alt="dummy"
                        className="object-cover"
                    />
                    <div className="bg-black/40 absolute top-0 h-full w-full flex items-center justify-center flex-col gap-4">
                        <h1 className="lg:text-7xl md:text-6xl text-5xl tracking-wide text-background">
                            Title Articel
                        </h1>
                    </div>
                </div>
                {modeEditor === 'editor' && <RichTextEditor
                    readOnly={false}
                    editor={editor}
                    initialValue={value}
                    onChange={onEditorValueChange}
                    toolBar={<>
                        <RenderToolbar />
                    </>}
                />}

                {modeEditor === 'view' &&
                    <div className="w-full space-y-4">
                        <div className="px-4">

                            <SlateRenderer value={viewValue} />
                        </div>


                    </div>

                }

            </section>

        </>
    )
}
export default Page