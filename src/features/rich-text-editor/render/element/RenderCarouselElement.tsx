"use client";
import React, { useEffect, useState, useMemo } from "react";
import { Transforms } from "slate";
import { ReactEditor, RenderElementProps, useSlateStatic } from "slate-react";
import Image from "next/image";
import { EmblaCarouselElement } from "@/lib/slate/slate";
import { CustomEditor } from "../../types";
import { Button } from "@/components/ui/button";

import { useDotButton, useEmblaCarouselParalax } from "@/lib/embla/emblaCarouselControl";
import { useCheckModeEditor } from "../../useCheckModeEditor";
import { cn } from "@/lib/utils";


type CarouselElementProps = {
    element: EmblaCarouselElement;
} & RenderElementProps;

export const RenderCarouselElementInner = ({ element, attributes, children }: CarouselElementProps) => {
    const editor = useSlateStatic() as CustomEditor;

    const [showSettings, setShowSettings] = useState(false);

    const { modeEditor, } = useCheckModeEditor()

    const TWEEN_FACTOR_BASE = useMemo(() => (element.mode === "parallax" ? 0.3 : 0), [element.mode]);

    const { emblaRef, emblaApi } = useEmblaCarouselParalax(TWEEN_FACTOR_BASE, { dragFree: false });

    const { scrollSnaps, onDotButtonClick, selectedIndex } = useDotButton(emblaApi);

    useEffect(() => {
        if (!emblaApi) return;

        emblaApi.reInit();

    }, [emblaApi, TWEEN_FACTOR_BASE]);




    return (
        <div {...attributes} className="relative group mb-2" contentEditable={false}>
            {/* Carousel container */}
            <div className="embla">
                <div className="w" >
                    <div className="embla__container" >
                        {element.images.map((img, index) => (
                            <div className={cn("embla__slide ", { "flex-[0_0_100%]!": element.mode === 'default' })} key={index}>
                                <div className="embla__parallax">
                                    <div className="embla__parallax__layer">
                                        <div className="embla__slide__img embla__parallax__img">
                                            <div className="aspect-video max-h-130">
                                                <Image
                                                    fill
                                                    className="object-cover"
                                                    src={img.url}
                                                    alt={img.alt || "dummy"}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Panjang pagination */}
                <div className="flex h-0.5 w-full justify-between mt-2 bg-gray-300">
                    {scrollSnaps.map((_, index) => (
                        <div
                            key={index}
                            className={`h-1 w-full cursor-pointer transition-all 
                                ${selectedIndex === index ? "bg-primary w-full" : ""
                                }`}
                            onClick={() => onDotButtonClick(index)}
                        />
                    ))}
                </div>
            </div>

            {/* Overlay Settings */}
            <Button
                onClick={() => setShowSettings((v) => !v)}
                variant={'secondary'}
                contentEditable={false}
                className="absolute top-2 right-2 z-20  opacity-0 group-hover:opacity-100 transition"
            >
                Settings
            </Button>

            <div className="bg-black/50 text-background flex items-center justify-center w-full h-full absolute top-0">
                Slide only working in view mode
            </div>

            {showSettings && (
                <div className="absolute top-10 right-2 bg-white border shadow-md z-30 p-2 rounded-md space-y-2">
                    {/* MODE */}
                    <div>
                        <div className="font-semibold">
                            <span>
                                Mode
                            </span>
                        </div>
                        {["default", "parallax"].map((m) => (
                            <Button
                                key={m}
                                size="sm"
                                variant="ghost"
                                className={element.mode === m ? "bg-gray-200" : ""}
                                onMouseDown={(e) => {
                                    e.preventDefault();
                                    Transforms.setNodes(
                                        editor,
                                        { mode: m as EmblaCarouselElement["mode"] },
                                        { at: ReactEditor.findPath(editor, element) }
                                    );
                                }}
                            >
                                {m}
                            </Button>
                        ))}
                    </div>

                    {/* REMOVE */}
                    <Button
                        size="sm"
                        variant="destructive"
                        onMouseDown={(e) => {
                            e.preventDefault();
                            Transforms.removeNodes(editor, {
                                at: ReactEditor.findPath(editor, element),
                            });
                        }}
                    >
                        Remove Carousel
                    </Button>
                </div>
            )}

            <span>{children}</span>
        </div>
    );
};

export const RenderCarouselElement = React.memo(RenderCarouselElementInner);
