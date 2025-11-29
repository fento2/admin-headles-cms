import { BaseEditor, Descendant } from "slate";
import { ReactEditor } from "slate-react";

export type CustomText = {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  fontSize?: string;
};

type PropertyElement = {
  align?: "left" | "center" | "right" | "justify";
  indent?: number;
};

export type ParagraphElement = {
  type: "paragraph";
  align?: PropertyElement["align"];
  children: CustomText[];
};

export type HeadingElement = {
  type: "heading";
  level: number;
  align?: PropertyElement["align"];
  children: CustomText[];
};

export type OrderedListElement = {
  type: "ol";
  align?: PropertyElement["align"];
  children: ListItemElement[];
};

export type UnorderedListElement = {
  type: "ul";
  align?: PropertyElement["align"];
  children: ListItemElement[];
};

export type ListItemElement = {
  type: "list-item";
  children: CustomText[];
};

export interface GridImageElement {
  type: "grid-image";
  urls: string[]; // array foto
  columns: number; // jumlah kolom grid
  gap: number; // spacing antar foto
  children: Descendant[]; // slate requirement
}
export type LinkElement = {
  type: "link";
  url: string;
  children: Descendant[]; // tetap boleh punya bold/italic dll
};

export type ImageElement = {
  type: "image";
  url: string;
  alt: string;
  width: number;
  height: number;
  children: Descendant[]; // Slate selalu perlu children
};

export type VideoElement = {
  type: "video";
  url: string;
  children: Descendant[];
};

export type QuoteElement = {
  type: "quote";
  align?: PropertyElement["align"];
  children: Descendant[];
};

export type CustomElement =
  | ParagraphElement
  | HeadingElement
  | ListItemElement
  | OrderedListElement
  | UnorderedListElement
  | ImageElement
  | GridImageElement
  | LinkElement
  | VideoElement
  | QuoteElement;

declare module "slate" {
  interface CustomTypes {
    Editor: BaseEditor & ReactEditor;
    Element: CustomElement;
    Text: CustomText;
  }
}
