"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowDownToLineIcon, ArrowUpToLineIcon, BoldIcon, Code, GalleryHorizontalIcon, ImageIcon, Images, ItalicIcon, LinkIcon, List, ListIndentDecrease, ListIndentIncrease, ListOrdered, MoveLeftIcon, QuoteIcon, RemoveFormattingIcon, Strikethrough, TextAlignCenter, TextAlignEnd, TextAlignJustify, TextAlignStart, Underline, } from "lucide-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { FullscreenButton } from "./FullScreenButton";
import { useRichTextStore } from "@/lib/zustand/useRichTextStore";
import { MarkButton } from "./MarkButton";
import { AlignButton } from "./AlignButton";
import { InsertImageButton } from "./InsertImageButton";
import { InsertGridImageButton } from "./InsertGridImageButton";
import { InsertLinkButton, } from "./InsertLinkButton";
import { InsertEmbedButton } from "./InsertEmbedButton";
import { RemoveMarkButton } from "./RemoveMarkButton";
import { ResetEditorButton } from "./ResetEditorButton";
import { ColorModal } from "./ColorModal";
import { InsertCarouselButton } from "./InsertCaouselButton";
import { ListButton } from "./ListButton";
import { IndentButton } from "./IndentButton";
import { InsertQuoteButton } from "./QuteButton";
import { FontSize } from "./FontSize";
import React from "react";
import { nanoid } from "nanoid";

const toolbarVariants = cva(
    "justify-between gap-20 px-8 lg:px-40 flex h-11 fixed w-full hide-scrollbar z-50 bg-background",
    {
        variants: {
            variant: {
                top: "fixed top-0 border-b",
                bottom: "fixed bottom-0 border-t",
            },
        },
        defaultVariants: {
            variant: "top",
        },
    }
);



const RenderToolbar = () => {
    const position = useRichTextStore((state) => state.toolbarPosition)

    const setPosition = useRichTextStore((state) => state.setToolbarPosition)

    const resetValue = useRichTextStore((state) => state.resetValue)

    const router = useRouter();

    return (
        <div className={cn(toolbarVariants({ variant: position }), 'overflow-auto')}>

            <div className="flex h-full">
                <Button
                    variant="ghost"
                    className="rounded-none hover:gap-4 h-full flex items-center"
                    onClick={() => router.back()}
                >
                    <MoveLeftIcon />
                    Back
                </Button>
            </div>

            <div className="flex h-full">


                <Separator orientation="vertical" />

                <MarkButton format="bold">
                    <BoldIcon />
                </MarkButton>

                <Separator orientation="vertical" />

                <MarkButton format="italic"  >
                    <ItalicIcon />
                </MarkButton>

                <Separator orientation="vertical" />

                <MarkButton format="underline" >
                    <Underline />
                </MarkButton>

                <Separator orientation="vertical" />

                <MarkButton format="strikethrough" >
                    <Strikethrough />
                </MarkButton>

                <Separator orientation="vertical" />

                <ColorModal />

                <Separator orientation="vertical" />

                <FontSize />

                <Separator orientation="vertical" />

                <Separator orientation="vertical" />

                <AlignButton align="left" >
                    <TextAlignStart />
                </AlignButton>

                <AlignButton align="center" >
                    <TextAlignCenter />
                </AlignButton>

                <AlignButton align="right">
                    <TextAlignEnd />
                </AlignButton>

                <AlignButton align="justify">
                    <TextAlignJustify />
                </AlignButton>

                <Separator orientation="vertical" />

                <ListButton format="ul" >
                    <List />
                </ListButton>
                <ListButton format="ol" >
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

                <InsertGridImageButton >
                    <Images />
                </InsertGridImageButton>

                <Separator orientation="vertical" />

                <InsertCarouselButton>
                    <GalleryHorizontalIcon />
                </InsertCarouselButton>

                <Separator orientation="vertical" />

                <InsertLinkButton >
                    <LinkIcon />
                </InsertLinkButton>

                <Separator orientation="vertical" />

                <InsertEmbedButton >
                    <Code />
                </InsertEmbedButton>

                <Separator orientation="vertical" />

                <InsertQuoteButton >
                    <QuoteIcon />
                </InsertQuoteButton>

                <Separator orientation="vertical" />

                <RemoveMarkButton>
                    <RemoveFormattingIcon />
                </RemoveMarkButton>

                <Separator orientation="vertical" />

                <ResetEditorButton resetValue={() => {
                    resetValue()
                }} />

                <Separator orientation="vertical" />


            </div>


            <div className="flex h-full gap-12">

                <FullscreenButton />

                <Button
                    size="icon"
                    variant="default"
                    className="rounded-none h-full"
                    onClick={() => setPosition(position === 'bottom' ? 'top' : 'bottom')}
                >
                    {position === 'bottom' ? <ArrowUpToLineIcon /> : <ArrowDownToLineIcon />}
                </Button>

            </div>

        </div>
    );
}


export default RenderToolbar



