"use client"
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Folder as FolderIcon, } from "lucide-react";
import { apiCallBe } from "@/lib/axios/config";
import Link from "next/link";

interface IFolder {
    name: string;
    path: string;
    external_id: string
}

const AssetList = () => {
    const [folders, setFolders] = useState<IFolder[]>([]);

    useEffect(() => {
        const getFolder = async () => {
            const { data } = await apiCallBe.get("/asset/folder");

            const cloudFolders = data.result.data.folders as IFolder[]
            console.log(data)
            setFolders(cloudFolders);
        };

        getFolder();
    }, []);

    return (
        <section className="container max-w-7xl mx-auto px-4 my-12">
            {/* Title */}
            <div className="flex justify-center">
                <h1 className="text-4xl font-bold">Folder</h1>
            </div>

            {/* Add Folder */}
            <div className="flex items-center gap-3">

            </div>

            {/* Folder Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {folders.map((folder, i) => (
                    <Link key={i}
                        href={`/asset/${folder.name}`}
                    >
                        <Card
                            className="relative cursor-pointer group transition-all hover:shadow-lg hover:bg-accent"
                        >
                            <CardContent className="p-4 flex flex-col items-center text-center gap-3">

                                <div className="p-3 rounded-xl bg-yellow-200 group-hover:bg-yellow-300 transition">
                                    <FolderIcon size={32} className="text-yellow-700" />
                                </div>

                                <span className="font-semibold text-base truncate w-full">
                                    {folder.name}
                                </span>

                                <span className="text-xs text-muted-foreground truncate w-full">
                                    {folder.path}
                                </span>

                            </CardContent>
                        </Card>
                    </Link>

                ))}
            </div>
        </section>
    );
};

export default AssetList;
