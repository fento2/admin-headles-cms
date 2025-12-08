"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { apiCallBe } from "@/lib/axios/config";
import { debounce } from "lodash";
import { ArticleType } from "./type";
import Link from "next/link";

type Props = {
    isOpen: boolean;
    onClose: () => void;
};

export const SearchModal = ({ isOpen, onClose }: Props) => {
    const [search, setSearch] = useState("");
    const [results, setResults] = useState<ArticleType[]>([]);
    const [loading, setLoading] = useState(false);


    const debouncedRef = useRef(
        debounce(async (value: string) => {
            if (!value.trim()) {
                setResults([]);
                return;
            }

            try {
                setLoading(true);

                const { data } = await apiCallBe.get("/article/me/list", {
                    params: {
                        search: value,
                        page: 1,
                        limit: 10,
                    },
                });

                setResults(data.result.data.data || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }, 600)
    );


    useEffect(() => {
        debouncedRef.current(search);
    }, [search]);


    useEffect(() => {
        const fn = debouncedRef.current;
        return () => fn.cancel();
    }, []);

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Search Articles</DialogTitle>
                </DialogHeader>

                <Input
                    placeholder="Type to search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {loading && <p className="text-sm text-muted-foreground mt-2">Loading...</p>}

                <div className="max-h-80 overflow-y-auto mt-4 space-y-2 flex flex-col">
                    {results.length > 0 ? (
                        results.map((article) => (
                            <Link key={article.id} href={`/editor?id=${article.id}`}>
                                <div
                                    className="border p-3 rounded-lg hover:bg-accent cursor-pointer"
                                >
                                    <p className="font-semibold truncate">{article.title}</p>
                                    <p className="italic text-sm text-slate-600">{article.category.nameEN}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {article.status} — {new Date(article.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </Link>

                        ))
                    ) : (
                        !loading &&
                        search && (
                            <p className="text-sm text-center text-muted-foreground">
                                No results found.
                            </p>
                        )
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
};
