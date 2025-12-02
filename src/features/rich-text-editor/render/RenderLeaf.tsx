
import { cn } from "@/lib/utils";
import { RenderLeafProps } from "slate-react";

export const RenderLeaf = (props: RenderLeafProps) => {

  let { children, } = props;
  const leaf = props.leaf;

  if (leaf.bold) children = <strong>{children}</strong>;
  if (leaf.italic) children = <em>{children}</em>;
  if (leaf.underline) children = <u>{children}</u>;
  if (leaf.fontSize) children = <span className={cn(leaf.fontSize)}>{children}</span>;
  if (leaf.strikethrough) children = <span style={{ textDecoration: "line-through" }}>{children}</span>
  if (leaf.color) children = <span style={{ color: leaf.color }}>{children}</span>

  return <span {...props.attributes}>{children}</span>;

};


