"use client";
import {
    withIsVoid,
    withLinks,
    withUniqueIds,
} from "@/features/rich-text-editor/helper";
import SlateRenderer from "@/features/rich-text-editor/SlateRenderer";
import RenderToolbar from "@/features/rich-text-editor/toolbar/RenderToolbar.tsx";
import { CustomEditor } from "@/features/rich-text-editor/types";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useMemo, useState, } from "react";
import { createEditor, Descendant } from "slate";
import { withHistory } from "slate-history";
import { withReact } from "slate-react";
import DragButtonMode, { useDragButtonMode } from "@/features/rich-text-editor/DragButtonMode";
import { Dialog, DialogContent, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useGetCategories } from "@/features/categories/api/useGetCategory";
import { useInterceptor } from "@/lib/axios/interceptors";
import { Separator } from "@/components/ui/separator";
import { ImageUpIcon, } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { useUploadImages } from "@/features/editor/api/useUploadImage";
import { useGetArticle } from "@/features/editor/api/useGetArticle";
import { useArticleStore } from "@/lib/zustand/useArticleStore";
import { useUpdateArticle } from "@/features/editor/api/useUpdateArticle";
import { Button } from "@/components/ui/button";

const RichTextEditor = dynamic(
    () => import("@/features/rich-text-editor/RichTextEditor"),
    { ssr: false }
);

const EditorPage = () => {
    useInterceptor();
    const { modeEditor } = useDragButtonMode();
    const { categories } = useGetCategories();

    const article = useArticleStore((state) => state.article);

    const { fetchArticle } = useGetArticle();
    const { handleUploadImages } = useUploadImages({ articleId: article?.id || null })
    const { updateArticle } = useUpdateArticle({ fetchArticle })


    const editor = useMemo(
        () =>
            withIsVoid(
                withUniqueIds(
                    withHistory(
                        withLinks(
                            withReact(createEditor())
                        )
                    )
                )
            ) as CustomEditor,
        []
    );

    const onEditorValueChange = useCallback(
        (newValue: Descendant[]) => {
            const isAstChange = editor.operations.some(
                (op) => op.type !== "set_selection"
            );
            if (!isAstChange) return;

            updateArticle({ content: newValue });
        },
        [editor.operations, updateArticle]
    );

    //this is locastaet for dialoc is use non autoSave Article update
    const [title, setTitle] = useState<string>(article?.title || "")
    const [categoryId, setCategoryId] = useState<number | undefined>(article?.categoryId || undefined)
    const [status, setStatus] = useState<string>(article?.status || "")
    const [language, setLanguage] = useState<string>(article?.language || "")
    const [open, setOpen] = useState(false)


    const onBtSaveManageArticle = () => {
        updateArticle({ title, categoryId, status, language, })
        setOpen(false)
    }


    if (!article) return (
        <div className="flex gap-4 justify-center items-center h-screen">
            <Spinner />  Loading Article...
        </div>
    )

    return (
        <section className="w-full font-serif">

            <div className="relative w-full h-[80vh] flex justify-center items-center">
                {article.coverImage ? (
                    <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        className="object-cover"
                    />
                ) : (
                    <span className="text-muted-foreground flex justify-center items-center text-5xl">
                        No Cover Image
                    </span>
                )}
                <div className="bg-black/40 absolute inset-0 flex items-center justify-center flex-col gap-4">
                    <Dialog open={open} onOpenChange={(v) => {
                        if (v) {
                            setTitle(article.title)
                            setCategoryId(article.categoryId)
                            setLanguage(article.language)
                            setStatus(article.status)
                        }
                        setOpen(v)
                    }}>

                        <DialogTrigger asChild>
                            <button
                                disabled={modeEditor === 'view'}
                                className="text-center max-w-7xl px-4 flex flex-col items-center gap-4 cursor-pointer disabled:cursor-auto"

                            >
                                <h1 className="lg:text-7xl md:text-6xl text-3xl tracking-wide text-background">
                                    {article.title || "'No Title'"}
                                </h1>

                                <Separator className="p-px" />
                                <div>
                                    <p className="md:text-3xl text-xl italic text-background">
                                        {categories.find(c => c.id === article.categoryId)?.nameEN}
                                    </p>
                                </div>
                            </button>
                        </DialogTrigger>


                        <DialogContent>
                            <DialogTitle className="text-center">Manage Article</DialogTitle>

                            <div>
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                            </div>

                            <div>
                                <Label>Category</Label>
                                <Select
                                    value={String(categoryId)}
                                    onValueChange={(v) => setCategoryId(Number(v))}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select language" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((c) => (
                                            <SelectItem key={c.id} value={String(c.id)}>
                                                {c.nameEN}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label>Language</Label>
                                <Select
                                    value={language}
                                    onValueChange={setLanguage}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {["ID", "EN"].map((s, i) => (
                                            <SelectItem key={i} value={s}>
                                                {s}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>

                                </Select>
                            </div>
                            <div>
                                <Label>Status</Label>
                                <Select
                                    value={status}
                                    onValueChange={setStatus}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {["DRAFT", "PUBLISHED"].map((s, i) => (
                                            <SelectItem key={i} value={s}>
                                                {s}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>

                                </Select>
                            </div>
                            <DialogFooter >
                                <Button className="w-full" onClick={() => onBtSaveManageArticle()}>Save</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>

                    {modeEditor === 'editor' && <div className="absolute top-5 right-5">
                        <span className="text-background">
                            {article.language}
                        </span>
                    </div>}

                </div>

                {/* Upload cover image */}
                {modeEditor === 'editor' && <div className="absolute bottom-10 right-5 flex flex-col items-end gap-2">
                    <div className="relative max-w-48">
                        <div className="w-full border text-background h-full absolute top-0 flex items-center justify-center gap-4">
                            <ImageUpIcon />
                            Cover Image
                        </div>
                        <Input
                            type="file"
                            accept="image/*"
                            className="opacity-0"
                            multiple={false}
                            onChange={async (e) => {
                                const res = await handleUploadImages(e, 1);

                                if (!res || res.length === 0) return;

                                updateArticle({
                                    coverImage: res[0].url,
                                    alt: res[0].alt ?? "cover image",
                                });
                            }}
                        />
                    </div>
                </div>}
            </div>

            {/* EDITOR MODE */}
            {modeEditor === "editor" && (
                <RichTextEditor
                    key={article.id}
                    readOnly={false}
                    editor={editor}
                    initialValue={article.content}
                    onChange={onEditorValueChange}
                    toolBar={<RenderToolbar />}
                    authorName={article.author.name}
                    publishedAt={article.publishedAt && article.status === 'PUBLISHED' ? new Date(article.publishedAt) : null}
                />
            )}

            {/* VIEW MODE */}
            {modeEditor === "view" && (
                <section className="w-full space-y-4 px-4 overflow-hidden">
                    <div className="w-full overflow-hidden md:my-12 my-8">
                        <div className="max-w-4xl container mx-auto min-h-screen space-y-4 text-[10px] md:text-base md:space-y-8">

                            <div className="w-fit flex items-center h-6 justify-between md:gap-4 gap-2 text-slate-500 italic">

                                <div className="flex items-center gap-2">
                                    <span>By</span>
                                    <span className="font-medium">{article.author.name || "unknown"}</span>
                                </div>


                                <Separator orientation="vertical" />

                                <span>
                                    {article.publishedAt
                                        ? new Date(article.publishedAt).toLocaleDateString("en-GB", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                        })
                                        : article.status}
                                </span>
                            </div>
                            <Separator />
                            <div>
                                <SlateRenderer value={article.content} />
                            </div>

                        </div>
                    </div>
                </section>
            )}

            <DragButtonMode />
        </section>
    );
}
export default EditorPage
