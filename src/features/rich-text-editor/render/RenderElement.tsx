import { PropertyElement } from "@/lib/slate/slate";
import { RenderElementProps } from "slate-react";
import { cn } from "@/lib/utils";
import { fontSize, indentLevelToClass, } from "../helper";
import { ImageElementComponent } from "./element/RenderImageElement";
import { RenderGridImageElement } from "./element/RenderGridElement";
import { RenderLinkElement } from "./element/RenderLinkElement";
import { RenderEmbedElement } from "./element/RenderEmbedButton";
import { RenderQuoteElement } from "./element/RenderQuoteElement";
import { RenderCarouselElement } from "./element/RenderCarouselElement";



export const RenderElement = ({ attributes, children, element }: RenderElementProps) => {

    const align = (element as PropertyElement).align || "left";

    const indent = indentLevelToClass((element as PropertyElement).indent)

    switch (element.type) {
        case "paragraph":
            return (
                <p
                    {...attributes}
                    style={{ textAlign: element.align }}
                    className={cn(indent)}
                >
                    {children}
                </p>
            );

        case "ul":
            return (
                <ul
                    {...attributes}
                    style={{ textAlign: align }}
                    className={cn("list-disc ml-6 space-y-1 list-inside", indent)}
                >
                    {children}
                </ul>
            );

        case "ol":
            return (
                <ol
                    {...attributes}
                    style={{ textAlign: align }}
                    className={cn("list-decimal ml-6 space-y-1 list-inside", indent)}
                >
                    {children}
                </ol>
            );

        case "list-item":
            return (
                <li
                    {...attributes}
                    className="leading-relaxed"
                >
                    {children}
                </li>
            );

        case "image":
            return <ImageElementComponent isEditor element={element} attributes={attributes}>
                {children}
            </ImageElementComponent>;

        case "grid-image":
            return (
                <RenderGridImageElement element={element} attributes={attributes} >
                    {children}
                </RenderGridImageElement>
            );
        case "link":
            return (
                <RenderLinkElement attributes={attributes} element={element}>
                    {children}
                </RenderLinkElement>
            );

        case "embed":
            return (
                <RenderEmbedElement attributes={attributes} element={element}>
                    {children}
                </RenderEmbedElement>
            );

        case "quote":
            return (
                <RenderQuoteElement attributes={attributes} element={element} key={element.id}>
                    {children}
                </RenderQuoteElement>
            );
        case "carousel":
            return (
                <RenderCarouselElement attributes={attributes} element={element}>
                    {children}
                </RenderCarouselElement>
            )
        default:
            return (
                <p
                    {...attributes}
                    style={{ textAlign: align, fontSize: fontSize[1].value }}
                >
                    {children}
                </p>
            );
    }



}