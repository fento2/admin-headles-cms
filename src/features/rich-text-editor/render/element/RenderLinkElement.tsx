import { ReactEditor, RenderElementProps, useSelected, useSlateStatic } from "slate-react";
import { LinkElement } from "@/lib/slate/slate";
import { Transforms } from "slate";

type RenderLinkElementProps = {
    element: LinkElement

} & RenderElementProps

export const RenderLinkElement = ({
    attributes,
    children,
    element,
}: RenderLinkElementProps) => {

    const selected = useSelected();
    const editor = useSlateStatic();

    const handleEditUrl = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        const newUrl = window.prompt("Edit URL", element.url);
        if (!newUrl) return;

        const path = ReactEditor.findPath(editor, element);

        Transforms.setNodes(editor, { url: newUrl }, { at: path });
    };

    return (
        <a
            {...attributes}
            href={element.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: element.color }}
            className={`text-blue-600 underline underline-offset-2 hover:no-underline cursor-pointer ${selected ? "outline outline-gray-300" : ""
                }`}
            onDoubleClick={handleEditUrl} // double-click untuk edit URL
        >
            {children}
        </a>
    );
};
