import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Folder as FolderIcon, Plus, Trash } from "lucide-react";
import { apiCallBe } from "@/lib/axios/config";

interface IFolder {
    name: string;
}

const FolderList = () => {
    const [folders, setFolders] = useState<IFolder[]>([]);
    const [newFolder, setNewFolder] = useState("");

    const addFolder = () => {

    };



    useEffect(() => {
        const getFolder = async () => {
            const { data } = await apiCallBe.get("/asset/folder");

            const cloudFolders = data.result.data.folders
            console.log(data)
            setFolders(cloudFolders);
        };

        getFolder();
    }, []);

    return (
        <div className="space-y-6">
            {/* Title */}
            <div className="flex justify-center">
                <h1 className="text-4xl font-bold">Folder</h1>
            </div>

            {/* Add Folder */}
            <div className="flex items-center gap-3">

                <Button onClick={addFolder} className="flex items-center gap-2">
                    <Plus size={18} />
                    Add Folder
                </Button>
            </div>

            {/* Folder Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {folders.map((folder, i) => (
                    <Card
                        key={i}
                        className="relative cursor-pointer group transition-all hover:shadow-lg hover:bg-accent"
                    >
                        <CardContent className="p-4 flex flex-col items-center text-center gap-3">

                            {/* Delete Button */}
                            <button

                                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition"
                            >
                                <Trash size={18} className="text-red-500" />
                            </button>

                            <div className="p-3 rounded-xl bg-yellow-200 group-hover:bg-yellow-300 transition">
                                <FolderIcon size={32} className="text-yellow-700" />
                            </div>

                            <span className="font-semibold text-base truncate w-full">
                                {folder.name}
                            </span>

                            <span className="text-xs text-muted-foreground truncate w-full">
                                {folder.name}
                            </span>

                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default FolderList;
