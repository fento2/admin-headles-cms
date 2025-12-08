"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowDownToLineIcon, ArrowUpToLineIcon, BoldIcon, Check, Code, GalleryHorizontalIcon, ImageIcon, Images, ItalicIcon, LinkIcon, List, ListIndentDecrease, ListIndentIncrease, ListOrdered, MoveLeftIcon, QuoteIcon, RemoveFormattingIcon, Strikethrough, TextAlignCenter, TextAlignEnd, TextAlignJustify, TextAlignStart, Underline, X, } from "lucide-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { FullscreenButton } from "./FullScreenButton";
import { MarkButton } from "./MarkButton";
import { AlignButton } from "./AlignButton";
import { InsertImageButton } from "./InsertImageButton";
import { InsertGridImageButton } from "./InsertGridImageButton";
import { InsertLinkButton, } from "./InsertLinkButton";
import { InsertEmbedButton } from "./InsertEmbedButton";
import { RemoveMarkButton } from "./RemoveMarkButton";
import { ColorModal } from "./ColorModal";
import { InsertCarouselButton } from "./InsertCaouselButton";
import { ListButton } from "./ListButton";
import { IndentButton } from "./IndentButton";
import { InsertQuoteButton } from "./QuteButton";
import { FontSize } from "./FontSize";
import { useToolbar } from "@/lib/zustand/useToolbarStore";
import { Spinner } from "@/components/ui/spinner";
import { useSaveButtonStore } from "@/lib/zustand/useSaveButtonStore";

const toolbarVariants = cva(
    "justify-between gap-20 px-8 lg:px-40 flex h-11 fixed w-full hide-scrollbar z-50 bg-gray-50",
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


const RenderToolbar = () => {
    const position = useToolbar((state) => state.position)
    const setPosition = useToolbar((state) => state.setPosition)
    const router = useRouter();
    const isLoadingSave = useSaveButtonStore((state) => state.isLoadingSave);
    const isSaved = useSaveButtonStore((state) => state.isSaved);
    const isFailed = useSaveButtonStore((state) => state.isFailed);



    return (
        <div className={cn(toolbarVariants({ variant: position }), 'overflow-auto')}>

            <div className="flex h-full gap-4 items-center">
                <Button
                    variant="default"
                    className="rounded-none hover:gap-4 h-full flex items-center"
                    onClick={() => router.back()}
                >
                    <MoveLeftIcon />
                    Back
                </Button>

                <Button
                    variant={isFailed ? "destructive" : 'ghost'}
                    disabled={isLoadingSave}
                    className="rounded-none h-full flex items-center gap-2"
                >
                    {isLoadingSave ? (
                        <>
                            <span>Save</span>
                            <Spinner />
                        </>
                    ) : isSaved ? (
                        <>
                            Saved <Check />
                        </>
                    ) : isFailed ? (
                        <>
                            Failed <X />
                        </>
                    ) : (
                        "Save"
                    )}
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
                {/* 
                <Separator orientation="vertical" />

                <ResetEditorButton resetValue={() => {
                    resetValue();
                }} /> */}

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



