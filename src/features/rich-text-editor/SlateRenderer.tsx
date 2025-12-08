"use client"
import React, { ReactNode, useState, } from "react";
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
import { X } from "lucide-react";
import { createPortal } from "react-dom";

const isText = (node: Descendant): node is CustomText => "text" in node;

const renderLeafManual = (leaf: CustomText) => {
  let text: React.ReactNode = leaf.text || <br />;

  if (leaf.bold) text = <strong>{text}</strong>;
  if (leaf.italic) text = <em>{text}</em>;
  if (leaf.underline) text = <u>{text}</u>;
  if (leaf.strikethrough) text = <span style={{ textDecoration: "line-through" }}>{text}</span>;
  if (leaf.color) text = <span style={{ color: leaf.color }}>{text}</span>;
  if (leaf.fontSize) text = <span className={cn(leaf.fontSize)}>{text}</span>;

  return <span className="whitespace-pre-wrap wrap-break-word">{text}</span>;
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
            <DialogImageWrapper src={element.image.url} alt={element.image.alt} width={element.image.width} height={element.image.height}>
              <div
                className={`relative w-full ${heightLevelsImage[element.heightLevel].value}`}
              >
                {element.image.url && <Image
                  src={element.image.url}
                  alt={element.image.alt}
                  fill
                  className={element.objectFit ? element.objectFit : "object-cover"}
                />}
              </div>
            </DialogImageWrapper>
          </div>
        )

      //void elemt
      case "grid-image":
        return (

          <div className="relative" key={element.id}>
            <div
              className="grid cursor-pointer"
              style={{
                gridTemplateColumns: `repeat(${element.columns}, 1fr)`,
                gap: element.gap,
              }}
            >
              {element.image.map((img, i) => (
                <DialogImageWrapper key={i} src={img.url} alt={img.alt} width={img.width} height={img.height}>
                  <div className="relative w-full aspect-square overflow-hidden">
                    {img.url && (
                      <Image
                        src={img.url}
                        alt={img.alt ?? ""}
                        fill
                        className={element.objectFit === "cover" ? "object-cover" : "object-contain"}
                      />
                    )}
                  </div>
                </DialogImageWrapper>
              ))}
            </div>
          </div>


        )

      case "link":
        return (
          <a
            key={element.id}
            href={element.url}
            style={{ color: element.color }}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-blue-600 underline underline-offset-2 hover:no-underline hover:cursor-pointer`}

          >
            {renderNodes(element.children)}
          </a>
        )

      //void elemt do dont render child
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
          <div key={element.id} className={cn("flex", element.align === 'center' ? "justify-center" : element.align === "right" ? "justify-end" : "justify-start",
            indentLevelToClass(element.indent ?? 0)

          )} >
            <blockquote
              style={{ borderLeftColor: element.color, color: element.color, }}
              className={cn(
                "md:border-l-2 border-l-2 border-slate-500 md:pl-12 pl-4 max-w-full shrink text-slate-700 italic"
              )}
            >

              {renderNodes(element.children)}

            </blockquote>
          </div>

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

  return renderNodes(value)

};

export default SlateRenderer;



const EmblaRenderer = (element: EmblaCarouselElement) => {

  const { emblaRef, emblaApi } = useEmblaCarouselParalax(element.style === "parallax" ? 0.4 : 0, { dragFree: false, });

  const { scrollSnaps, onDotButtonClick, selectedIndex } = useDotButton(emblaApi);

  return (
    <div key={element.id} className="relative group mb-2" >
      <div className="embla">
        <div className="" ref={emblaRef}>
          <div className="embla__container" >
            {element.images.map((img, index) => (
              <div className={cn("embla__slide lg:flex-[0_0_105%]! flex-[0_0_100%]!",)} key={index}>
                <div className="embla__parallax">
                  <div className="embla__parallax__layer">
                    <div className="embla__slide__img embla__parallax__img">
                      <DialogImageWrapper src={img.url} alt={img.alt} width={img.width} height={img.height}>

                        <div className="aspect-video max-h-130">
                          {img.url && <Image
                            fill
                            className="object-cover"
                            src={img.url}
                            alt={img.alt || "image carousel"}
                          />}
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
  src: string;
  alt: string;
  width?: number
  height?: number
  children: ReactNode;
}

export const DialogImageWrapper: React.FC<DialogImageWrapperProps> = ({ src, alt, children, height, width }) => {
  const [showImg, setShowImg] = useState(false);

  return (
    <div>
      {/* Trigger */}
      <div onClick={() => setShowImg(true)}>
        {children}
      </div>

      {/* Modal */}
      {showImg && (
        createPortal(<div className="fixed inset-0 z-50 flex items-center justify-center">

          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setShowImg(false)}
          >
          </div>

          {/* Content */}
          <div className="relative z-50 max-w-4xl mx-4">
            <X className="ml-auto mb-2 md:mb-4 md:w-12 md:h-12 text-background cursor-pointer"
              onClick={() => setShowImg(false)}
              strokeWidth={1}
            />
            {src && (
              <Image
                src={src}
                alt={alt}
                width={width || 20000}
                height={height || 20000}
              />
            )}
          </div>
        </div>, document.body)

      )}
    </div>
  );
}
