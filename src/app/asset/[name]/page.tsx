"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EllipsisVertical } from "lucide-react";


type Asset = {
    id: string;
    url: string;
    name: string;
};

// Dummy data
const dummyAssets: Asset[] = [
    { id: "1", url: "https://images.pexels.com/photos/34408172/pexels-photo-34408172.jpeg", name: "Foto 1" },
    { id: "2", url: "https://images.pexels.com/photos/34408172/pexels-photo-34408172.jpeg", name: "Foto 2" },
    { id: "3", url: "https://images.pexels.com/photos/34408172/pexels-photo-34408172.jpeg", name: "Foto 3" },
    { id: "4", url: "https://images.pexels.com/photos/34408172/pexels-photo-34408172.jpeg", name: "Foto 4" },
    { id: "5", url: "https://images.pexels.com/photos/34408172/pexels-photo-34408172.jpeg", name: "Foto 5" },
    { id: "6", url: "https://images.pexels.com/photos/34408172/pexels-photo-34408172.jpeg", name: "Foto 6" },
];

const FolderName = () => {
    const [assets, setAssets] = useState<Asset[]>(dummyAssets);
    const [selected, setSelected] = useState<string[]>([]);
    const [selectMode, setSelectMode] = useState(false);

    const toggleSelect = (id: string) => {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
        );
    };

    const toggleSelectMode = () => {
        setSelectMode(!selectMode);
        if (selectMode) setSelected([]);
    };

    const handleDelete = (id: string) => {
        setAssets((prev) => prev.filter((a) => a.id !== id));
    };

    const handleCopyURL = (url: string) => {
        navigator.clipboard.writeText(url);
        alert("URL copied!");
    };

    return (
        <div className="container mx-auto max-w-7xl px-8 my-12">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Assets / Media Library</h1>
                <div className="flex gap-2">
                    <Button onClick={toggleSelectMode}>
                        {selectMode ? "Batal Pilih" : "Pilih"}
                    </Button>
                    {selectMode && <Button variant="destructive">Delete Selected</Button>}
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {assets.length === 0 ? (
                    <p>No assets uploaded.</p>
                ) : (
                    assets.map((asset) => (
                        <Card key={asset.id} className="overflow-hidden relative p-0" onClick={() => toggleSelect(asset.id)}>
                            {/* Checkbox shadcn, muncul hanya saat selectMode aktif */}
                            {selectMode && (
                                <div className="absolute top-2 left-2 z-10">
                                    <Checkbox
                                        checked={selected.includes(asset.id)}
                                        onCheckedChange={() => toggleSelect(asset.id)}
                                    />
                                </div>
                            )}

                            {/* Dropdown titik tiga */}
                            {!selectMode && <div className="absolute top-2 right-2 z-10">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild >
                                        <button className="p-2 rounded-full hover:bg-accent/40">
                                            <EllipsisVertical className="text-background" size={30} />
                                        </button>

                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem onClick={() => handleCopyURL(asset.url)}>
                                            Copy URL
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleDelete(asset.id)}>
                                            Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>}

                            <CardContent className="px-0 space-y-3 pb-3">
                                <div className="relative w-full lg:h-60 h-40">

                                    <Image
                                        src={asset.url}
                                        alt={asset.name}
                                        fill
                                        className="object-cover"
                                    />
                                    {selectMode && (
                                        <div className="bg-black/50 absolute w-full h-full top-0 left-0" />
                                    )}
                                </div>
                                <span className="p-4">
                                    {asset.name}
                                </span>
                            </CardContent>


                        </Card>
                    ))
                )}
            </div>

        </div>
    );
};

export default FolderName;
