"use client";

import { Card } from "@/components/ui/card";
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue,
} from "@/components/ui/select";
import { ArticleStatus } from "@/features/articles/type";
import { useInterceptor } from "@/lib/axios/interceptors";
import { Header } from "@/features/articles/Header";
import { ArticleList, ArticleListSkeleton } from "@/features/articles/ArticleList";
import { useGetCategories } from "@/features/categories/api/useGetCategory";
import { useGetMyArticleList } from "@/features/articles/api/useGetMyArticleList";
import { Button } from "@/components/ui/button";
import { apiCallBe } from "@/lib/axios/config";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { SearchModal } from "@/features/articles/SeachModal";
import { SearchIcon } from "lucide-react";

export const ArticlesPage = () => {
    useInterceptor();

    const {
        articleList,
        pagination: { nextPage, prevPage },
        updateUrlParams,
        setCategoryId,
        setSortBy,
        setSortOrder,
        setStatus,
        getArticleList,
        categoryId,
        lang,
        setLang,
        setPage,
        sortBy,
        sortOrder,
        status,
        totalPages,
        page,
        loading
    } = useGetMyArticleList();

    const { categories: categoryList } = useGetCategories();

    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [showCheckbox, setShowCheckbox] = useState(false);

    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const toggleSelect = (id: number) => {
        setSelectedIds((prev) =>
            prev.includes(id)
                ? prev.filter((i) => i !== id)
                : [...prev, id]
        );
    };

    const onDeletedArticle = async () => {
        try {


            setSelectedIds([]);
            setShowCheckbox(false);


            await apiCallBe.delete("/article", {
                data: { articleIds: selectedIds },
            });

            setSelectedIds([]);
            getArticleList();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="md:px-8 px-4 my-24 w-full max-w-7xl mx-auto">
            {/* Header */}
            <Header
                getArticleList={getArticleList}
                onDeletedArticle={onDeletedArticle}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
                setShowCheckBox={() => setShowCheckbox((prev) => !prev)}
                showCheckBox={showCheckbox}
            />

            <div className="flex justify-end mb-4">
                <Button onClick={() => setIsSearchOpen(true)}><SearchIcon /></Button>
            </div>

            <SearchModal
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
            />

            {/* Filters */}
            <div className="grid grid-cols-2 md:grid-cols-5 md:gap-4 gap-1 mb-6 ">

                {/* Category */}
                <div className="flex flex-col gap-2">
                    <Label className="text-sm font-medium">Category</Label>
                    <Select
                        onValueChange={(v) => {
                            const val = v === "all" ? null : Number(v);
                            setCategoryId(val);
                            setPage(1);
                            updateUrlParams({ categoryId: val, page: 1 });
                        }}
                        defaultValue={categoryId ? String(categoryId) : "all"}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            {categoryList.map((c) => (
                                <SelectItem key={c.id} value={String(c.id)}>
                                    {c.nameEN}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Status */}
                <div className="flex flex-col gap-2">
                    <Label className="text-sm font-medium">Status</Label>
                    <Select
                        onValueChange={(v) => {
                            const val = v === "all" ? null : (v as ArticleStatus);
                            setStatus(val);
                            setPage(1);
                            updateUrlParams({ status: val, page: 1 });
                        }}
                        defaultValue={status || "all"}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="DRAFT">Draft</SelectItem>
                            <SelectItem value="PUBLISHED">Published</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* language */}
                <div className="flex flex-col gap-2">
                    <Label className="text-sm font-medium">Language</Label>
                    <Select
                        onValueChange={(v) => {
                            const val = v === "all" ? null : (v as "ID" | "EN");
                            setLang(val);
                            setPage(1);
                            updateUrlParams({ language: val, page: 1 });
                        }}
                        defaultValue={lang || "all"}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="ID">ID</SelectItem>
                            <SelectItem value="EN">EN</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Sort by */}
                <div className="flex flex-col gap-2">
                    <Label className="text-sm font-medium">Sort By</Label>
                    <Select
                        onValueChange={(v) => {
                            setSortBy(v as "createdAt" | "title");
                            setPage(1);
                            updateUrlParams({ sortBy: v, page: 1 });
                        }}
                        defaultValue={sortBy}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="createdAt">Created At</SelectItem>
                            <SelectItem value="title">Title</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Sort order */}
                <div className="flex flex-col gap-2">
                    <Label className="text-sm font-medium">Order</Label>
                    <Select
                        onValueChange={(v) => {
                            setSortOrder(v as "asc" | "desc");
                            setPage(1);
                            updateUrlParams({ sortOrder: v, page: 1 });
                        }}
                        defaultValue={sortOrder}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Order" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="asc">Ascending</SelectItem>
                            <SelectItem value="desc">Descending</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

            </div>

            {/* List */}
            {articleList.length ? (
                <ArticleList
                    articleList={articleList}
                    selectedIds={selectedIds}
                    showChekBox={!showCheckbox}
                    toggleSelect={toggleSelect}
                />

            ) : (
                <>
                    {loading ? <ArticleListSkeleton /> : <div className="text-center my-24">Create Your Article!</div>}
                </>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                    <Button onClick={prevPage} disabled={page === 1}>
                        Previous
                    </Button>
                    <span className="px-2 py-1">
                        {page} / {totalPages}
                    </span>
                    <Button onClick={nextPage} disabled={page === totalPages}>
                        Next
                    </Button>
                </div>
            )}
        </div>
    );
};