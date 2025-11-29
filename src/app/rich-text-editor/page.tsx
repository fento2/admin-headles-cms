"use client"
import { useRichTextStore } from "@/lib/zustand/useRichTextStore"
import dynamic from "next/dynamic";

const RichTextEditor = dynamic(() => import("@/features/rich-text-editor/RichTextEditor"), {
    ssr: false,
});
const Page = () => {
    const value = useRichTextStore((state) => state.value)
    const setValue = useRichTextStore((state) => state.setValue)


    return (
        <>
            <section className="w-full">

                <RichTextEditor value={value} setValue={setValue} />
            </section>
        </>
    )
}
export default Page