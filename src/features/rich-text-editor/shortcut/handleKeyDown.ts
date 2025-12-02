// import { Editor } from "slate";
// import { CustomEditor } from "../types";

// export const handleKeyDown = (
//   event: React.KeyboardEvent,
//   editor: CustomEditor
// ) => {
//   if (!editor.selection) return;

//   if (event.ctrlKey || event.metaKey) {
//     switch (event.key) {
//       case "b":
//       case "B":
//         event.preventDefault();
//         toggleMark(editor, "bold");
//         break;
//       case "i":
//       case "I":
//         event.preventDefault();
//         toggleMark(editor, "italic");
//         break;
//       case "u":
//       case "U":
//         event.preventDefault();
//         toggleMark(editor, "underline");
//         break;
//     }
//   }
// };

// const toggleMark = (editor: CustomEditor, format: string) => {
//   const isActive = Editor.marks(editor)?.[format] === true;
//   if (isActive) {
//     Editor.removeMark(editor, format);
//   } else {
//     Editor.addMark(editor, format, true);
//   }
// };
