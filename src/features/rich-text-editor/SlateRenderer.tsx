import React, { ReactNode, useEffect, useState } from "react";
import { Descendant } from "slate";
import {
  CustomElement,
  CustomText,
  EmblaCarouselElement,
} from "@/lib/slate/slate";
import { cn } from "@/lib/utils";
import { heightLevelsImage, indentLevelToClass } from "./helper";
import Image from "next/image";
import { toEmbedURL } from "./render/element/RenderEmbedButton";
import { useDotButton, useEmblaCarouselParalax } from "@/lib/embla/emblaCarouselControl";
import { X, XIcon } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const isText = (node: Descendant): node is CustomText => "text" in node;

export const renderLeafManual = (leaf: CustomText) => {
  let text: React.ReactNode = leaf.text || <br />;

  if (leaf.bold) text = <strong>{text}</strong>;
  if (leaf.italic) text = <em>{text}</em>;
  if (leaf.underline) text = <u>{text}</u>;
  if (leaf.strikethrough) text = <span style={{ textDecoration: "line-through" }}>{text}</span>;
  if (leaf.color) text = <span style={{ color: leaf.color }}>{text}</span>;
  if (leaf.fontSize) text = <span className={cn(leaf.fontSize)}>{text}</span>;

  return <span style={{ whiteSpace: "pre-wrap" }}>{text}</span>;
};

const renderNodes = (nodes: Descendant[]): React.ReactNode => {
  return nodes.map((node, idx) => {
    if (isText(node)) {
      return <span key={idx}>{renderLeafManual(node)}</span>;
    }

    const element = node as CustomElement;

    switch (element.type) {
      case "paragraph":
        return (

          <p key={element.id}
            style={{ textAlign: element.align }}
            className={cn(indentLevelToClass(element.indent ?? 0))}
          >
            {renderNodes(element.children)}
          </p>


        );

      case "ul":
        return (

          <ul
            key={element.id}
            style={{ textAlign: element.align }}
            className={cn("list-disc ml-6 space-y-1 list-inside", cn(indentLevelToClass(element.indent ?? 0)))}
          >
            {renderNodes(element.children)}
          </ul>


        );

      case "ol":
        return (
          <ol
            key={element.id}
            style={{ textAlign: element.align }}
            className={cn("list-decimal ml-6 space-y-1 list-inside", cn(indentLevelToClass(element.indent ?? 0)))}
          >
            {renderNodes(element.children)}
          </ol>


        );

      case "list-item":
        return (

          <li
            key={element.id}
            className="leading-relaxed"
          >
            {renderNodes(element.children)}
          </li>


        );

      //void elemnt
      case 'image':
        return (

          <div key={element.id} className="relative">
            <div
              className={`relative w-full ${heightLevelsImage[element.heightLevel].value}`}
            >
              <Image
                src={element.url}
                alt={element.alt}
                fill
                className={element.objectFit ? element.objectFit : "object-cover"}
              />
            </div>
          </div>

        )

      //void elemt
      case "grid-image":
        return (

          <div key={element.id}
            className="grid cursor-pointer"
            style={{
              gridTemplateColumns: `repeat(${element.columns}, 1fr)`,
              gap: element.gap
            }}

          >
            {element.image.map((img, i) => (
              <div key={i} className="relative w-full aspect-square overflow-hidden">
                <Image src={img.url} alt={img.alt ?? ""} fill className="object-cover" />
              </div>
            ))}
          </div>
        )

      case "link":
        return (
          <a
            key={element.id}
            href={element.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-blue-600 underline underline-offset-2 hover:text-blue-800`}

          >
            {renderNodes(element.children)}
          </a>
        )

      //void elemt
      case "embed":
        const url = toEmbedURL(element.url)
        return (
          <div key={element.id}>
            <div className="relative w-full aspect-video">
              {url ? <iframe
                src={url}
                className="absolute top-0 left-0 w-full h-full"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-pictur"
                allowFullScreen
              /> :
                <div className="absolute top-0 left-0 w-full h-full border text-center items-center justify-center flex text-2xl">
                  Invalid Url
                </div>
              }
            </div>
          </div>
        )
      case "quote":
        return (
          <blockquote key={element.id}
            className={cn("flex", element.align === 'center' ? "justify-center" : element.align === "right" ? "justify-end" : "justify-start",
              indentLevelToClass(element.indent ?? 0), 'text-slate-700 italic'
            )}>
            <div
              style={{ borderLeftColor: element.color, color: element.color, }}
              className={cn(
                "md:border-l-4 border-l-2 border-slate-300 md:pl-4 pl-2 italic max-w-full hrink"
              )}
            />

            {renderNodes(element.children)}
          </blockquote>
        )

      //void elemt
      case "carousel":
        return (
          <EmblaRenderer {...element} key={element.id} />
        )

      default:
        return null;
    }
  });
};

// Usage di komponen
interface Props {
  value: Descendant[];
}

const SlateRenderer: React.FC<Props> = ({ value }) => {


  return (
    <section className="min-h-screen max-w-4xl container mx-auto my-12">
      {renderNodes(value)}
    </section>
  )
};

export default SlateRenderer;



const EmblaRenderer = (element: EmblaCarouselElement) => {


  const { emblaRef, emblaApi } = useEmblaCarouselParalax(element.mode === "parallax" ? 0.3 : 0, { dragFree: false });

  const { scrollSnaps, onDotButtonClick, selectedIndex } = useDotButton(emblaApi);

  return (
    <div key={element.id} className="relative group mb-2" >
      <div className="embla">
        <div className="" ref={emblaRef}>
          <div className="embla__container" >
            {element.images.map((img, index) => (
              <div className={cn("embla__slide ", { "flex-[0_0_100%]!": element.mode === 'default' })} key={index}>
                <div className="embla__parallax">
                  <div className="embla__parallax__layer">
                    <div className="embla__slide__img embla__parallax__img">
                      <DialogImageWrapper src={img.url} alt={img.alt}>

                        <div className="aspect-video max-h-130">
                          <Image
                            fill
                            className="object-cover"
                            src={img.url}
                            alt={img.alt || "dummy"}
                          />
                        </div>
                      </DialogImageWrapper>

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

    </div>
  )
}





interface DialogImageWrapperProps {
  src: string; // image fullscreen
  alt?: string;
  children: ReactNode; // element yang diklik untuk trigger
}

export const DialogImageWrapper: React.FC<DialogImageWrapperProps> = ({ src, alt, children }) => {

  return (
    <Dialog >
      {/* Trigger */}
      <DialogTrigger asChild>

        {children}

      </DialogTrigger>

      {/* Modal */}
      <DialogContent className="rounded-none w-fit h-fit ">

        <DialogTitle>
        </DialogTitle>
        <div className="relative w-full h-full">
          <Image
            src={src}
            alt={alt || ""}
            width={100000}
            height={100000}

          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
