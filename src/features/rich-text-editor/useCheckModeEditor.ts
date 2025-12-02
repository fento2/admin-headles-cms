import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type ModeEditorType = "editor" | "view";

export const useCheckModeEditor = () => {
  const searchParams = useSearchParams();
  const [modeEditor, setModeEditor] = useState<ModeEditorType>("editor");

  useEffect(() => {
    const chekUrl = () => {
      if (searchParams.get("mode") === "view") {
        setModeEditor("view");
      }
      if (searchParams.get("mode") === "editor") {
        setModeEditor("editor");
      }
      return;
    };

    chekUrl();
  }, [searchParams]);

  return {
    modeEditor,
    setModeEditor,
  };
};
