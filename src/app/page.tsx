"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Category = {
  id: number;
  nameID: string;
  nameEN: string;
};

type Article = {
  id: number;
  title: string;
  categoryId: number;
};

export default function CategoryPage() {
  const [categories, setCategories] = useState<Category[]>([
    { id: 1, nameID: "Teknologi", nameEN: "Technology" },
    { id: 2, nameID: "Perjalanan", nameEN: "Travel" },
  ]);

  const [articles, setArticles] = useState<Article[]>([
    { id: 1, title: "AI in 2025", categoryId: 1 },
    { id: 2, title: "Top Destinations 2025", categoryId: 2 },
    { id: 3, title: "Tech Startups", categoryId: 1 },
  ]);

  const [nameID, setNameID] = useState("");
  const [nameEN, setNameEN] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  // Create / Update
  const handleSave = () => {
    if (editId !== null) {
      // Update
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id === editId ? { ...cat, nameID, nameEN } : cat
        )
      );
      setEditId(null);
    } else {
      // Create
      const newCat: Category = {
        id: Date.now(),
        nameID,
        nameEN,
      };
      setCategories((prev) => [...prev, newCat]);
    }
    setNameID("");
    setNameEN("");
  };

  // Delete
  const handleDelete = (id: number) => {
    // Cek dulu ada article pakai category?
    const usedArticles = articles.filter((a) => a.categoryId === id);
    if (usedArticles.length > 0) {
      alert(
        `Cannot delete category. ${usedArticles.length} article(s) are still using this category.`
      );
      return;
    }
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  // Edit
  const handleEdit = (cat: Category) => {
    setEditId(cat.id);
    setNameID(cat.nameID);
    setNameEN(cat.nameEN);
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Manage Categories</h1>

      {/* Form Create / Edit */}
      <div className="space-y-2 mb-6">
        <div>
          <Label>Category Name (ID)</Label>
          <Input value={nameID} onChange={(e) => setNameID(e.target.value)} />
        </div>
        <div>
          <Label>Category Name (EN)</Label>
          <Input value={nameEN} onChange={(e) => setNameEN(e.target.value)} />
        </div>
        <Button onClick={handleSave}>{editId ? "Update" : "Create"}</Button>
      </div>

      {/* List Categories */}
      <table className="table-auto border-collapse border border-gray-300 w-full">
        <thead>
          <tr className="border-b">
            <th className="border px-2 py-1">ID</th>
            <th className="border px-2 py-1">Name (ID)</th>
            <th className="border px-2 py-1">Name (EN)</th>
            <th className="border px-2 py-1">Articles</th>
            <th className="border px-2 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => {
            const catArticles = articles.filter((a) => a.categoryId === cat.id);
            return (
              <tr key={cat.id} className="border-b">
                <td className="border px-2 py-1">{cat.id}</td>
                <td className="border px-2 py-1">{cat.nameID}</td>
                <td className="border px-2 py-1">{cat.nameEN}</td>
                <td className="border px-2 py-1">
                  {catArticles.length}
                </td>
                <td className="border px-2 py-1 space-x-2">
                  <Button size="sm" onClick={() => handleEdit(cat)}>Edit</Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(cat.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </main>
  );
}
