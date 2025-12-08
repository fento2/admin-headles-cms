"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiCallBe } from "@/lib/axios/config";
import { useInterceptor } from "@/lib/axios/interceptors";
import { Category, useGetCategories } from "@/features/categories/api/useGetCategory";
import {
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell,
} from "@/components/ui/table";

export default function CategoryPage() {
    useInterceptor();
    const { categories, fetchCategories } = useGetCategories();
    const [nameID, setNameID] = useState("");
    const [nameEN, setNameEN] = useState("");
    const [editId, setEditId] = useState<number | null>(null);

    const handleSave = async () => {
        try {
            if (editId !== null) {
                await apiCallBe.patch(`/category/${editId}`, { nameID, nameEN });
            } else {
                await apiCallBe.post("/category", { nameID, nameEN });
            }

            setNameID("");
            setNameEN("");
            setEditId(null);
            fetchCategories();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (cat: Category) => {
        setEditId(cat.id);
        setNameID(cat.nameID);
        setNameEN(cat.nameEN);
    };

    const handleDelete = async (cat: Category) => {
        if (cat.articles.length > 0) return;
        const confirmed = window.confirm(`Are you sure you want to delete category "${cat.nameEN}"?`);
        if (!confirmed) return;

        try {
            await apiCallBe.delete(`/category/${cat.id}`);
            fetchCategories();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <main className="md:p-8 p-4 w-full max-w-4xl mx-auto mt-11 md:mt-0">
            <h1 className="text-2xl font-bold mb-4">Manage Categories</h1>

            {/* Form Create / Edit */}
            <div className="space-y-2 mb-6">
                <div className="space-y-2">
                    <Label>Category Name (ID)</Label>
                    <Input value={nameID} onChange={(e) => setNameID(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label>Category Name (EN)</Label>
                    <Input value={nameEN} onChange={(e) => setNameEN(e.target.value)} />
                </div>
                <Button onClick={handleSave}>{editId ? "Update" : "Create"}</Button>
            </div>

            {/* ShadCN Table */}
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Slug</TableHead>
                            <TableHead>Name (ID)</TableHead>
                            <TableHead>Name (EN)</TableHead>
                            <TableHead>Articles</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {categories.map((cat) => (
                            <TableRow key={cat.id}>
                                <TableCell>{cat.id}</TableCell>
                                <TableCell>{cat.slug}</TableCell>
                                <TableCell>{cat.nameID}</TableCell>
                                <TableCell>{cat.nameEN}</TableCell>
                                <TableCell className="text-center">{cat.articles.length}</TableCell>
                                <TableCell className="flex gap-2 justify-center">
                                    <Button size="sm" onClick={() => handleEdit(cat)}>
                                        Edit
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="destructive"
                                        onClick={() => handleDelete(cat)}
                                        disabled={cat.articles.length > 0}
                                        title={cat.articles.length > 0 ? "Cannot delete category with articles" : ""}
                                    >
                                        Delete
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </main>
    );
}
