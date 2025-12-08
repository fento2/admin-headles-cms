import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { ArticleType } from "./type"
import Link from "next/link"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

type ArticleListProps = {
    articleList: ArticleType[];
    selectedIds: number[];
    toggleSelect: (id: number) => void;
    showChekBox: boolean;
};

export const ArticleList = ({
    articleList,
    selectedIds,
    toggleSelect,
    showChekBox,
}: ArticleListProps) => {
    return (
        <div className="
            grid
            grid-cols-1               
            sm:grid-cols-2             
            lg:grid-cols-3                        
            gap-5
        ">
            {articleList.map((a) => (
                <div key={a.id} className="relative group">

                    {/* Checkbox */}
                    <Checkbox
                        checked={selectedIds.includes(a.id)}
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleSelect(a.id);
                        }}
                        hidden={showChekBox}
                        className={`
                            absolute top-3 left-3 z-10 w-8 h-8
                            bg-background text-primary 
                        `}
                    />

                    {/* Card */}
                    <Link href={`/editor?id=${a.id}`}>
                        <Card className="rounded-none border overflow-hidden cursor-pointer transition-all hover:shadow-lg">
                            <CardContent className="p-0">
                                <div className="relative w-full h-48 sm:h-52 lg:h-56 flex items-center justify-center bg-foreground/20">

                                    {a.coverImage ? (
                                        <Image
                                            src={a.coverImage}
                                            alt={a.title}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <span className="text-lg text-muted-foreground">
                                            No Cover Image
                                        </span>
                                    )}
                                </div>

                                <div className="p-4">
                                    <h2 className="font-semibold text-lg truncate">{a.title}</h2>
                                    <p className="text-sm text-gray-500">{a.category.nameEN}</p>

                                    <div className="flex items-center justify-between mt-2">
                                        <span className="text-xs font-semibold">{a.language}</span>
                                        <span className="text-xs text-gray-400">
                                            {new Date(a.createdAt).toLocaleDateString("id-ID")}
                                        </span>
                                    </div>

                                    <span
                                        className={cn(
                                            "block mt-2 font-semibold text-sm",
                                            {
                                                "text-green-600": a.status === "PUBLISHED",
                                                "text-yellow-500": a.status === "DRAFT",
                                            }
                                        )}
                                    >
                                        {a.status}
                                    </span>

                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                </div>
            ))}
        </div>
    );
};


export const ArticleListSkeleton = ({ count = 6 }) => {
    return (
        <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-5
    ">
            {Array.from({ length: count }).map((_, idx) => (
                <Card key={idx} className="rounded-none border overflow-hidden animate-pulse">
                    <CardContent className="p-0">
                        {/* Image placeholder */}
                        <div className="relative w-full h-48 sm:h-52 lg:h-56 bg-gray-200" />

                        {/* Text placeholders */}
                        <div className="p-4 space-y-2">
                            <div className="h-5 w-3/4 bg-gray-300 rounded"></div> {/* title */}
                            <div className="h-4 w-1/2 bg-gray-300 rounded"></div> {/* category */}
                            <div className="flex justify-between mt-2">
                                <div className="h-3 w-1/6 bg-gray-300 rounded"></div> {/* language */}
                                <div className="h-3 w-1/4 bg-gray-300 rounded"></div> {/* date */}
                            </div>
                            <div className="h-4 w-1/3 bg-gray-300 rounded mt-2"></div> {/* status */}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};
