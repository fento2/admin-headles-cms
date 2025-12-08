import { QuoteElement } from "@/lib/slate/slate"
import { cn } from "@/lib/utils"
import { RenderElementProps } from "slate-react"
import { indentLevelToClass } from "../../helper"

type RenderQuoteElementProps = {
    element: QuoteElement,
} & RenderElementProps

export const RenderQuoteElement = ({ attributes, children, element, }: RenderQuoteElementProps) => {
    return (
        <div  {...attributes} className={cn("flex", element.align === 'center' ? "justify-center" : element.align === "right" ? "justify-end" : "justify-start",
            indentLevelToClass(element.indent ?? 0)

        )} >
            <blockquote
                style={{ borderLeftColor: element.color, color: element.color, }}
                className={cn(
                    "md:border-l-2 border-l-2 border-slate-500 md:pl-12 pl-4 max-w-full shrink text-slate-700 italic"
                )}
            >

                {children}
            </blockquote>
        </div>



    )
}