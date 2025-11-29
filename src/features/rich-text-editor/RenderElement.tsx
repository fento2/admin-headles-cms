import { PropertyElement } from "@/lib/slate/slate";
import Image from "next/image";
import { ResizableBox } from "react-resizable";
import { Transforms } from "slate";
import { ReactEditor, RenderElementProps } from "slate-react";
import { CustomEditor } from "./Canvas";
import { cn } from "@/lib/utils";

type RenderElementComponentProps = RenderElementProps & { editor: CustomEditor }

export const RenderElement = ({ attributes, children, element, editor }: RenderElementComponentProps) => {

    const toYouTubeEmbedURL = (url: string) => {
        const regex =
            /(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/;

        const match = url.match(regex);
        if (!match) return url; // fallback kalau URL invalid

        const id = match[1];
        return `https://www.youtube.com/embed/${id}`;
    };

    const textAlign = (element as PropertyElement).align || "left";
    const textIndent = (element as PropertyElement).indent || 0
    switch (element.type) {
        case "paragraph":
            return (
                <p
                    {...attributes}
                    style={{ textAlign, textIndent }}
                >
                    {children}
                </p>
            );

        case "ul":
            return (
                <ul
                    {...attributes}
                    style={{ textAlign }}
                    className={cn("list-disc ml-6 space-y-1 list-inside")}
                >
                    {children}
                </ul>
            );

        case "ol":
            return (
                <ol
                    {...attributes}
                    style={{ textAlign }}
                    className="list-decimal ml-6 space-y-1 list-inside"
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
            return (
                <div {...attributes}>
                    <div contentEditable={false}>
                        <ResizableBox
                            height={element.height}
                            axis="y"                     // hanya boleh resize vertical
                            minConstraints={[0, 150]}    // min tinggi
                            maxConstraints={[0, 900]}    // max tinggi
                            resizeHandles={['s']}        // handle bawah saja
                            onResizeStop={(e, data) => {
                                Transforms.setNodes(
                                    editor,
                                    { height: data.size.height },
                                    { at: ReactEditor.findPath(editor, element) }
                                );
                            }}
                            className="w-full"
                        >
                            <div
                                className="relative w-full"
                                style={{
                                    height: element.height,
                                }}
                            >
                                <Image
                                    src={element.url}
                                    alt=""
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </ResizableBox>
                    </div>
                </div>
            );

        case "grid-image":
            return (
                <div
                    {...attributes}
                    contentEditable={false}
                    className={`flex justify-center`}
                    style={{
                        gridTemplateColumns: `repeat(${element.columns}, 1fr)`,
                        gap: element.gap
                    }}
                >
                    {element.urls.map((url, i) => (
                        <div key={i} className="relative w-full aspect-square overflow-hidden">
                            <Image src={url} alt="" fill className="object-cover" />
                        </div>
                    ))}
                </div>
            );

        case "link":
            return (
                <a
                    {...attributes}
                    href={element.url}
                    onClick={(e) => {
                        // cek ctrl/cmd
                        if (!(e.metaKey || e.ctrlKey)) {
                            e.preventDefault();
                        }
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline underline-offset-2 hover:text-blue-800"
                >
                    {children}
                </a>
            );

        case "video":
            return (
                <div {...attributes} contentEditable={false} >
                    <div className="relative w-full aspect-video">
                        <iframe
                            src={toYouTubeEmbedURL(element.url)}
                            className="absolute top-0 left-0 w-full h-full"
                            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>
            );

        case "quote":
            return (
                <blockquote
                    {...attributes}
                    className="border-l-4 border-gray-400 pl-4 ml-12 italic text-gray-700"
                >
                    {children}
                </blockquote>
            );

        default:
            return (
                <p
                    {...attributes}
                    style={{ textAlign }}
                >
                    {children}
                </p>
            );
    }



}