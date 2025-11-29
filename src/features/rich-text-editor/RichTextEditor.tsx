"use client";

import React, { useMemo, useState, } from "react";
import { createEditor, Descendant, Editor, Transforms } from "slate";
import { Slate, withReact, useSlate, } from "slate-react";
import { withHistory, } from "slate-history";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowDownToLineIcon, ArrowUpToLineIcon, Bold, ExpandIcon, ImageIcon, Images, ItalicIcon, LinkIcon, List, ListIndentDecrease, ListIndentIncrease, ListOrdered, MoveLeftIcon, Strikethrough, TextAlignCenter, TextAlignEnd, TextAlignJustify, TextAlignStart, Underline, YoutubeIcon } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GridImageElement, ImageElement, LinkElement, ParagraphElement, PropertyElement, QuoteElement, VideoElement } from "@/lib/slate/slate";
import 'react-resizable/css/styles.css';
import Canvas, { CustomEditor } from "@/features/rich-text-editor/Canvas";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { FullscreenButton } from "./FullScreenButton";

const toolbarVariants = cva(
    "justify-between gap-20 px-8 lg:px-40 flex h-11 w-full overflow-auto hide-scrollbar z-50 bg-background",
    {
        variants: {
            variant: {
                top: "sticky top-0 border-b",
                bottom: "fixed bottom-0 border-t",
            },
        },
        defaultVariants: {
            variant: "top",
        },
    }
);



type RichTextEditorProps = {
    value: Descendant[]
    setValue: (value: Descendant[]) => void
} & React.ComponentProps<"div">
const RichTextEditor = ({ value, setValue, className }: RichTextEditorProps) => {
    const editor = useMemo(() => withHistory(withReact(createEditor())) as CustomEditor, []);
    const [position, setPosition] = useState<"top" | "bottom" | null | undefined>('top')
    const router = useRouter();

    const MarkButton = ({
        format,
        children,
    }: {
        format: "bold" | "italic" | "underline" | "strikethrough"
        children: React.ReactNode;
    }) => {
        const editor = useSlate() as CustomEditor;
        const isActive = Editor.marks(editor)?.[format] === true;

        const toggleMark = () => {
            if (!editor.selection) return;
            if (isActive) Editor.removeMark(editor, format);
            else Editor.addMark(editor, format, true);
        };

        return (
            <Button
                onMouseDown={(e) => {
                    e.preventDefault();
                    toggleMark();
                }}
                size="icon"
                variant="ghost"
                className={`rounded-none hover:bg-gray-300 h-full ${isActive ? "bg-gray-300" : ""}`}
            >
                {children}
            </Button>
        );
    };

    const IndentButton = ({
        step = 10,
        type,
        children,
    }: {
        step?: number;
        type: "increment" | "decrement"
        children: React.ReactNode;
    }) => {
        const editor = useSlate() as CustomEditor;

        const [match] = Editor.nodes(editor, {
            match: (node) => !Editor.isEditor(node) && 'type' in node && node.type === 'paragraph',
        });
        const currentIndent = match ? (match[0] as PropertyElement).indent || 0 : 0;

        const handleIndent = () => {
            if (!editor.selection) return;
            let newIndent
            if (type === 'increment') {
                newIndent = currentIndent + step;
                if (newIndent > 200) return
            } else {
                newIndent = currentIndent - step
                if (newIndent < 0) return
            }
            Transforms.setNodes(
                editor,
                { indent: newIndent } as PropertyElement,
                {
                    match: (node) => !Editor.isEditor(node) && 'type' in node && node.type === 'paragraph',
                }
            );
        };

        return (
            <Button
                onMouseDown={(e) => {
                    e.preventDefault();
                    handleIndent();
                }}
                size="icon"
                variant="ghost"
                className="rounded-none hover:bg-gray-300 h-full"
            >
                {children}
            </Button>
        );
    };

    const ListButton = ({
        format,
        children,
    }: {
        format: "ul" | "ol";
        children: React.ReactNode;
    }) => {
        const editor = useSlate() as CustomEditor;

        // cek apakah selection sudah dalam list dengan tipe ini
        const [match] = Editor.nodes(editor, {
            match: (n) => !Editor.isEditor(n) && 'type' in n && n.type === format,
        });
        const isActive = !!match;

        const toggleList = () => {
            if (!editor.selection) return;

            const isList = isActive;

            // Jika sudah list, unwrapping (ubah menjadi paragraf)
            Transforms.unwrapNodes(editor, {
                match: (n) =>
                    !Editor.isEditor(n) && 'type' in n && (n.type === 'ul' || n.type === 'ol'),
                split: true,
            });

            // Ubah semua list-item menjadi paragraph
            Transforms.setNodes(
                editor,
                { type: 'paragraph' },
                { match: (n) => !Editor.isEditor(n) && 'type' in n && n.type === 'list-item' }
            );

            if (!isList) {
                // Wrap selection dengan list baru
                const block = { type: format, children: [] };
                Transforms.wrapNodes(editor, block, { split: true });

                // Pastikan tiap item adalah list-item
                Transforms.setNodes(
                    editor,
                    { type: 'list-item' },
                    { match: (n) => !Editor.isEditor(n) && 'type' in n && n.type === 'paragraph' }
                );
            }
        };

        return (
            <Button
                onMouseDown={(e) => {
                    e.preventDefault();
                    toggleList();
                }}
                size="icon"
                variant="ghost"
                className={`rounded-none hover:bg-gray-300 h-full ${isActive ? "bg-gray-300" : ""}`}
            >
                {children}
            </Button>
        );
    };

    const AlignButton = ({
        align,
        children,
    }: {
        align: PropertyElement['align']
        children: React.ReactNode;
    }) => {
        const editor = useSlate() as CustomEditor;

        // cek apakah selection ada block paragraph atau list dengan align ini
        const [match] = Editor.nodes(editor, {
            match: (node) =>
                !Editor.isEditor(node) &&
                'type' in node &&
                ['paragraph', 'ul', 'ol'].includes(node.type),
        });
        const isActive = match ? (match[0] as PropertyElement).align === align : false;

        const toggleAlign = () => {
            if (!editor.selection) return;

            Transforms.setNodes(
                editor,
                { align },
                {
                    match: (node) =>
                        !Editor.isEditor(node) &&
                        'type' in node &&
                        ['paragraph', 'ul', 'ol'].includes(node.type),
                }
            );
        };

        return (
            <Button
                onMouseDown={(e) => {
                    e.preventDefault();
                    toggleAlign();
                }}
                size="icon"
                variant="ghost"
                className={`rounded-none hover:bg-gray-300 h-full ${isActive ? 'bg-gray-300' : ''}`}
            >
                {children}
            </Button>
        );
    };

    const FontSizeDropdown = () => {
        const editor = useSlate() as CustomEditor;
        const marks = Editor.marks(editor) || {};
        const currentSize = marks.fontSize;

        const setFontSize = (size: string) => {
            if (!editor.selection) return;
            Editor.addMark(editor, "fontSize", size);
        };

        const textSize = [
            {
                name: "small",
                value: "text-sm md:text-base lg:text-lg",
            },
            {
                name: "medium",
                value: "text-base md:text-lg lg:text-xl",
            },
            {
                name: "large",
                value: "text-xl md:text-2xl lg:text-3xl"
            },
            {
                name: "xl",
                value: "text-2xl md:text-4xl lg:text-5xl",
            },
            {
                name: "2xl",
                value: "text-3xl md:text-5xl lg:text-7xl",
            }


        ]

        return (
            <Select
                value={currentSize}
                defaultValue={textSize[1].value}
                onValueChange={(value) => setFontSize(value)}
            >
                <SelectTrigger className="text-base border-none rounded-none hover:bg-gray-300 h-full!">
                    <SelectValue placeholder="Font Size" />
                </SelectTrigger>
                <SelectContent>
                    {textSize.map((size) => (
                        <SelectItem key={size.name} value={size.value}>
                            {size.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

        );
    };

    const InsertImageButton = ({
        children,
    }: {
        children: React.ReactNode;
    }) => {
        const editor = useSlate() as CustomEditor
        const getUrlImage = (url: string) => {

            const image: ImageElement = {
                type: "image",
                url,
                alt: 'dummy',
                width: 300,
                height: 500,
                children: [{ text: "" }],
            };

            Transforms.insertNodes(editor, image);
            Transforms.insertNodes(editor, { type: "paragraph", children: [{ text: "" }] });
        }

        return (
            <Button
                onMouseDown={(e) => {
                    e.preventDefault();
                    const url = prompt("Image URL:");
                    if (url) getUrlImage(url);
                }}
                size="icon"
                variant="ghost"
                className={`rounded-none hover:bg-gray-300 h-full`}
            >
                {children}
            </Button>
        )
    }

    const InsertGridImageButton = ({ children }: { children: React.ReactNode }) => {
        const editor = useSlate() as CustomEditor;

        const insertGrid = (urls: string[]) => {
            const grid: GridImageElement = {
                type: "grid-image",
                urls,
                columns: 6, // default 3 kolom
                gap: 8,     // default 8px
                children: [{ text: "" }],
            };

            Transforms.insertNodes(editor, grid);

            // Tambahkan paragraph agar user bisa lanjut ngetik
            Transforms.insertNodes(editor, {
                type: "paragraph",
                children: [{ text: "" }]
            });
        };

        return (
            <Button
                onMouseDown={(e) => {
                    e.preventDefault();

                    const input = prompt(
                        "Masukkan URL gambar (pisahkan dengan koma atau enter):"
                    );

                    if (!input) return;

                    const urls = input
                        .split(/[\n,]/)
                        .map((u) => u.trim())
                        .filter((u) => u.length > 0);

                    if (urls.length > 0) insertGrid(urls);
                }}
                size="icon"
                variant="ghost"
                className="rounded-none hover:bg-gray-300 h-full"
            >
                {children}
            </Button>
        );
    };

    const InsertLinkButton = ({
        children,
    }: {
        children: React.ReactNode;
    }) => {
        const editor = useSlate() as CustomEditor;

        const insertLink = (url: string, text: string) => {
            const link: LinkElement = {
                type: "link",
                url,
                children: [{ text }],
            };

            Transforms.insertNodes(editor, link);
            Transforms.insertNodes(editor, {
                type: "paragraph",
                children: [{ text: "" }],
            });
        };

        return (
            <Button
                onMouseDown={(e) => {
                    e.preventDefault();

                    const url = prompt("Link URL:");
                    if (!url) return;

                    const text = prompt("Link Text (apa teksnya?)") || url;

                    insertLink(url, text);
                }}
                size="icon"
                variant="ghost"
                className="rounded-none hover:bg-gray-300 h-full"
            >
                {children}
            </Button>
        );
    };

    const InsertVideoButton = ({ children }: { children: React.ReactNode }) => {
        const editor = useSlate() as CustomEditor;

        const insertVideo = (url: string) => {
            const video: VideoElement = {
                type: "video",
                url,
                children: [{ text: "" }],
            };

            Transforms.insertNodes(editor, video);
            Transforms.insertNodes(editor, {
                type: "paragraph",
                children: [{ text: "" }],
            });
        };

        return (
            <Button
                onMouseDown={(e) => {
                    e.preventDefault();
                    const url = prompt("YouTube URL:");
                    if (url) insertVideo(url);
                }}
                size="icon"
                variant="ghost"
                className="rounded-none hover:bg-gray-300 h-full"
            >
                {children}
            </Button>
        );
    };

    const InsertQuoteButton = ({ children }: { children: React.ReactNode }) => {
        const editor = useSlate() as CustomEditor;

        const insertQuote = () => {
            const node: QuoteElement = {
                type: "quote",
                children: [{ text: "" }],
            };

            Transforms.insertNodes(editor, node);
        };

        return (
            <Button
                onMouseDown={(e) => {
                    e.preventDefault();
                    insertQuote();
                }}
                size="icon"
                variant="ghost"
                className="rounded-none hover:bg-gray-300 h-full"
            >
                {children}
            </Button>
        );
    };

    const InsertParagraphButton = ({ children }: { children: React.ReactNode }) => {
        const editor = useSlate() as CustomEditor;

        const insertParagraph = () => {
            if (!editor.selection) return;

            // ubah node saat ini jadi paragraph
            Transforms.setNodes(
                editor,
                { type: "paragraph" },
                {
                    match: (n) =>
                        !Editor.isEditor(n) && 'type' in n && n.type !== 'paragraph',
                }
            );

            // pastikan ada text kosong agar bisa ketik
            const [match] = Editor.nodes(editor, {
                match: (n) => !Editor.isEditor(n) && 'type' in n && n.type === 'paragraph',
            });

            if (match) {
                const node = match[0] as ParagraphElement; // <-- ganti any
                if (!node.children || node.children.length === 0) {
                    Transforms.insertNodes(editor, { text: "" });
                }
            }

        };

        return (
            <Button
                onMouseDown={(e) => {
                    e.preventDefault();
                    insertParagraph();
                }}
                size="icon"
                variant="ghost"
                className="rounded-none hover:bg-gray-300 h-full"
            >
                {children}
            </Button>
        );
    };

    return (
        <main className="w-full space-y-4 font-serif">
            <div>
                <Slate editor={editor} initialValue={value} onChange={(newValue) => setValue(newValue)}
                >
                    <div className={cn(toolbarVariants({ className, variant: position }), "drop-shadow-xs")}>

                        <div className="flex h-full">
                            <Button
                                variant="ghost"
                                className="rounded-none hover:bg-gray-300 h-full flex items-center"
                                onClick={() => router.back()}
                            >
                                <MoveLeftIcon />
                                Back
                            </Button>
                        </div>

                        <div className="flex h-full">

                            <Separator orientation="vertical" />

                            <MarkButton format="bold">
                                <Bold />
                            </MarkButton>

                            <Separator orientation="vertical" />

                            <MarkButton format="italic">
                                <ItalicIcon />
                            </MarkButton>

                            <Separator orientation="vertical" />

                            <MarkButton format="underline">
                                <Underline />
                            </MarkButton>

                            <Separator orientation="vertical" />

                            <MarkButton format="strikethrough">
                                <Strikethrough />
                            </MarkButton>

                            <Separator orientation="vertical" />

                            <FontSizeDropdown />

                            <Separator orientation="vertical" />

                            <AlignButton align="left">
                                <TextAlignStart />
                            </AlignButton>
                            <AlignButton align="center">
                                <TextAlignCenter />
                            </AlignButton>
                            <AlignButton align="right">
                                <TextAlignEnd />
                            </AlignButton>
                            <AlignButton align="justify">
                                <TextAlignJustify />
                            </AlignButton>

                            <Separator orientation="vertical" />

                            <ListButton format="ul">
                                <List />
                            </ListButton>
                            <ListButton format="ol">
                                <ListOrdered />
                            </ListButton>

                            <Separator orientation="vertical" />

                            <IndentButton type="increment">
                                <ListIndentIncrease />
                            </IndentButton>
                            <IndentButton type="decrement">
                                <ListIndentDecrease />
                            </IndentButton>

                            <Separator orientation="vertical" />

                            <InsertImageButton>
                                <ImageIcon />
                            </InsertImageButton>

                            <Separator orientation="vertical" />

                            <InsertGridImageButton>
                                <Images />
                            </InsertGridImageButton>

                            <Separator orientation="vertical" />

                            <InsertLinkButton>
                                <LinkIcon />
                            </InsertLinkButton>

                            <Separator orientation="vertical" />

                            <InsertVideoButton>
                                <YoutubeIcon />
                            </InsertVideoButton>

                            <Separator orientation="vertical" />

                            <InsertQuoteButton>
                                Q
                            </InsertQuoteButton>

                            <Separator orientation="vertical" />

                            <InsertParagraphButton>
                                P
                            </InsertParagraphButton>

                            <Separator orientation="vertical" />
                        </div>

                        <div className="flex h-full gap-12">

                            <FullscreenButton />

                            <Button
                                size="icon"
                                variant="default"
                                className="rounded-none hover:bg-gray-300 h-full"
                                onClick={() => setPosition((prev) => prev === 'bottom' ? 'top' : 'bottom')}
                            >
                                {position === 'bottom' ? <ArrowUpToLineIcon /> : <ArrowDownToLineIcon />}
                            </Button>

                        </div>


                    </div>
                    <div className="w-full px-4">
                        <Canvas editor={editor} />
                    </div>


                </Slate>
            </div >
            {/* 
            <pre className="overflow-auto p-2 bg-gray-100">
                {JSON.stringify(value, null, 2)}
            </pre> */}

        </main >
    );
}


export default RichTextEditor