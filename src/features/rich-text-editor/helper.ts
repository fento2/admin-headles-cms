import {
  Descendant,
  Editor,
  EditorNormalizeOptions,
  Text,
  Node,
  BaseSelection,
} from "slate";
import { CustomEditor } from "./types";
import { Element, Transforms } from "slate";
import { nanoid } from "nanoid";

export const indentLevelToClass = (level?: number) => {
  switch (level) {
    case 1:
      return "pl-2 md:pl-4 lg:pl-6";
    case 2:
      return "pl-4 md:pl-8 lg:pl-12";
    case 3:
      return "pl-6 md:pl-12 lg:pl-18";
    case 4:
      return "pl-8 md:pl-16 lg:pl-24";
    case 5:
      return "pl-10 md:pl-20 lg:pl-30";
    default:
      return "";
  }
};

export const fontSize = [
  {
    name: "small",
    value: "text-sm md:text-base lg:text-lg",
  },
  {
    name: "medium",
    value: "text-base md:text-lg lg:text-xl",
  },
  {
    name: "large",
    value: "text-xl md:text-2xl lg:text-3xl",
  },
  {
    name: "xl",
    value: "text-2xl md:text-4xl lg:text-5xl",
  },
  {
    name: "2xl",
    value: "text-3xl md:text-5xl lg:text-7xl",
  },
  {
    name: "3xl",
    value: "text-5xl md:text-7xl lg:text-9xl",
  },
];

export const initialValue: Descendant[] = [
  {
    id: nanoid(),
    type: "paragraph",
    children: [{ text: "write somethig...", fontSize: fontSize[1].value }],
    align: "left",
    indent: 0,
  },
];
export const heightLevelsImage = [
  { level: 1, value: "h-32 md:h-40 lg:h-48" },
  { level: 2, value: "h-40 md:h-56 lg:h-64" },
  { level: 3, value: "h-56 md:h-72 lg:h-80" },
  { level: 4, value: "h-64 md:h-80 lg:h-96" },
  { level: 5, value: "h-64 md:h-[28rem] lg:h-[32rem]" },
];

export const presetColors = [
  { name: "Primary", value: "oklch(0.3865 0.1249 22.4315)" },
  { name: "Secondary", value: "#d97706" },
  { name: "Accent", value: "oklch(27.9% 0.041 260.031)" },
  { name: "Quote", value: "#677689" },
  { name: "Default", value: "black" },
];

export const isInParagraph = (editor: Editor, selection: BaseSelection) => {
  if (!selection) return false;

  const [match] = Editor.nodes(editor, {
    at: selection,
    match: (n) => Element.isElement(n) && n.type === "paragraph",
  });

  return !!match;
};

export const withLinks = (editor: Editor) => {
  const { isInline, normalizeNode } = editor;

  editor.isInline = (element) =>
    element.type === "link" ? true : isInline(element);

  editor.normalizeNode = (entry) => {
    const [node, path] = entry;

    if (Element.isElement(node) && node.type === "link") {
      const hasText = node.children.some(
        (child) => Text.isText(child) && child.text.trim() !== ""
      );

      if (!hasText) {
        const { selection } = editor;

        const insideLink = selection
          ? Editor.above(editor, {
              at: selection,
              match: (n) => Element.isElement(n) && n.type === "link",
            })
          : null;

        if (insideLink) {
          return normalizeNode(entry);
        }

        Transforms.removeNodes(editor, { at: path });
        return;
      }
    }

    normalizeNode(entry);
  };

  return editor;
};

export function withUniqueIds(editor: CustomEditor) {
  const { normalize } = editor;

  editor.normalize = (options?: EditorNormalizeOptions) => {
    const map: { [key: string]: true } = {};
    for (const [elem, path] of Node.elements(editor, {})) {
      if ("type" in elem && Element.isElement(elem)) {
        if (elem.id == null) {
          Transforms.setNodes(editor, { id: nanoid() }, { at: path });
          return;
        }
        if (elem.id in map) {
          console.log("Duplicate found: ", elem.id, path);
          Transforms.setNodes(editor, { id: nanoid() }, { at: path });
          return;
        }
        map[elem.id] = true;
      }
    }
    // Fall back to the original `normalize` to enforce other constraints.
    normalize(options);
  };

  return editor;
}

export const withIsVoid = (editor: CustomEditor) => {
  const { isVoid } = editor;

  const voidTypes = ["image", "embed", "grid-image", "carousel"];
  editor.isVoid = (element) => {
    return voidTypes.includes(element.type) ? true : isVoid(element);
  };

  return editor;
};
