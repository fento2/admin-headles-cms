import { Transforms } from "slate";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { EmblaCarouselElement, Images } from "@/lib/slate/slate";
import { nanoid } from "nanoid";
import { fontSize, isInParagraph } from "../helper";
import { useSlateSelector } from "slate-react";

export const InsertCarouselButton = ({ children }: { children: React.ReactNode }) => {

    const editor = useSlateSelector((ed) => ed);

    const canInsert = useSlateSelector((ed) => isInParagraph(ed, ed.selection));

    const insertCarousel = (images: Images[]) => {
        const carousel: EmblaCarouselElement = {
            id: nanoid(),
            type: "carousel",
            mode: "default",
            images,
            children: [{ text: "", fontSize: fontSize[1].value }],
        };

        Transforms.insertNodes(editor, carousel);

        Transforms.insertNodes(editor, {
            id: nanoid(),
            type: "paragraph",
            children: [{ text: "", fontSize: fontSize[1].value }],
        });
    };

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    onMouseDown={(e) => {
                        e.preventDefault();

                        const input = prompt(
                            "Masukkan URL gambar carousel (pisahkan dengan koma atau enter):"
                        );

                        if (!input) return;

                        const images: Images[] = input
                            .split(/[\n,]/)
                            .map((url) => url.trim())
                            .filter((url) => url.length > 0)
                            .map((url) => ({ url, alt: url }));

                        if (images.length) insertCarousel(images);
                    }}
                    disabled={!canInsert}
                    size="icon"
                    variant="ghost"
                    className="rounded-none h-full"
                >
                    {children}
                </Button>
            </TooltipTrigger>
            <TooltipContent>Insert Carousel</TooltipContent>
        </Tooltip>
    );
};
