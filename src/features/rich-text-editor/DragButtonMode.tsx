import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion'
import { EyeIcon, PencilIcon } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';



const DragButtonMode = () => {
    const { modeEditor, setModeEditor } = useDragButtonMode()
    const [isDragging, setIsDragging] = useState(false);
    const [dragStartPos, setDragStartPos] = useState({ x: 0, y: 0 });
    const router = useRouter()
    const searchParams = useSearchParams()
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.key.toLowerCase() === "e") {
                e.preventDefault();
                setModeEditor(prev => (prev === "editor" ? "view" : "editor"));
            }
        };

        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [setModeEditor]);

    return (
        <>
            <motion.div
                drag
                dragMomentum={false}
                onDragStart={(e, info) => {
                    setDragStartPos({ x: info.point.x, y: info.point.y });
                    setIsDragging(false);
                }}
                onDrag={(e, info) => {
                    const dx = Math.abs(info.point.x - dragStartPos.x);
                    const dy = Math.abs(info.point.y - dragStartPos.y);

                    // kalau gerak > 3px → anggap drag beneran
                    if (dx > 3 || dy > 3) setIsDragging(true);
                }}
                onDragEnd={() => {
                    setTimeout(() => setIsDragging(false), 50); // reset
                }}
                style={{
                    position: "fixed",
                    bottom: 50,
                    right: 50,
                    zIndex: 9999,
                }}
                className="rounded-full border-gray-500 border shadow-lg shadow-black/50"
            >
                <Button
                    size='icon-lg'
                    onClick={(e) => {
                        if (isDragging) {
                            e.preventDefault();
                            return;
                        }
                        const params = new URLSearchParams(Array.from(searchParams.entries()));
                        params.set("mode", modeEditor === "editor" ? "view" : "editor");

                        router.replace("?" + params.toString(), { scroll: false });

                    }}
                    className={cn(
                        "rounded-full cursor-pointer"
                        , { "cursor-grab": isDragging },
                        "shadow-2xl"
                    )}
                >
                    {modeEditor === "editor" ? <PencilIcon /> : <EyeIcon />}
                </Button>
            </motion.div>
        </>
    );
}

export default DragButtonMode







type ModeEditorType = "editor" | "view";

export const useDragButtonMode = () => {
    const [modeEditor, setModeEditor] = useState<ModeEditorType>("editor");
    const searchParams = useSearchParams();
    const router = useRouter();

    useEffect(() => {
        const checkUrl = () => {
            const currentMode = searchParams.get("mode") as ModeEditorType;
            let mode = currentMode;

            if (mode !== "editor" && mode !== "view") {
                // ambil semua query yang ada
                const params = new URLSearchParams(Array.from(searchParams.entries()));
                params.set("mode", "editor");
                router.replace("?" + params.toString());
                mode = "editor";
            }

            setModeEditor(mode);
        };

        checkUrl();
    }, [searchParams, router]);

    return { modeEditor, setModeEditor };
};