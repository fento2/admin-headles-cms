import { BaseEditor, Descendant } from "slate";
import { ReactEditor } from "slate-react";

export type CustomText = {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  color?: string;
  fontSize: string;
};

type PropertyElement = {
  align?: "left" | "center" | "right" | "justify";
  indent?: number;
};

export type ParagraphElement = {
  id: string;
  type: "paragraph";
  align?: PropertyElement["align"];
  indent?: PropertyElement["indent"];
  children: CustomText[];
};

export type HeadingElement = {
  id: string;
  type: "heading";
  level: number;
  align?: PropertyElement["align"];
  children: CustomText[];
};

export type OrderedListElement = {
  id: string;
  type: "ol";
  indent?: PropertyElement["indent"];
  align?: PropertyElement["align"];
  children: ListItemElement[];
};

export type UnorderedListElement = {
  id: string;
  type: "ul";
  indent?: PropertyElement["indent"];
  align?: PropertyElement["align"];
  children: ListItemElement[];
};

export type ListItemElement = {
  id: string;
  type: "list-item";
  children: CustomText[];
};

export interface GridImageElement {
  id: string;
  type: "grid-image";
  image: Image[];
  objectFit: "cover" | "contain";
  columns: number;
  gap: string;
  children: Descendant[];
}

export type LinkElement = {
  id: string;
  type: "link";
  color?: string;
  url: string;
  children: Descendant[];
};

export type ImageElement = {
  id: string;
  type: "image";
  image: Image;
  heightLevel: number;
  objectFit?: string;
  children: Descendant[];
};

export type EmbedElement = {
  id: string;
  type: "embed";
  url: string;
  children: Descendant[];
};

export type QuoteElement = {
  id: string;
  type: "quote";
  color?: string;
  align?: PropertyElement["align"];
  indent?: PropertyElement["indent"];
  children: Descendant[];
};

export type Image = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
};

export type EmblaCarouselElement = {
  id: string;
  type: "carousel";
  style?: "default" | "parallax";
  images: Image[];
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
  | EmbedElement
  | QuoteElement
  | EmblaCarouselElement;

declare module "slate" {
  interface CustomTypes {
    Editor: BaseEditor & ReactEditor;
    Element: CustomElement;
    Text: CustomText;
  }
}
