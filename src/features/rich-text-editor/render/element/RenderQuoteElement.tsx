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
            'text-slate-700 italic'
        )}>
            <blockquote
                style={{ borderLeftColor: element.color, color: element.color, }}
                className={cn(
                    "md:border-l-2 border-l-2 border-slate-300 md:pl-4 pl-2 italic max-w-full s shrink"
                )}
            >

                {children}
            </blockquote>
        </div>



    )
}