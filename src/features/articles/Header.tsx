import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useInterceptor } from "@/lib/axios/interceptors"
import { DialogTitle } from "@radix-ui/react-dialog"
import { Plus, X } from "lucide-react"
import { useState } from "react"
import { useGetCategories } from "../categories/api/useGetCategory"
import { z } from "zod"
import { apiCallBe } from "@/lib/axios/config"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"



type HeaderProps = {
    getArticleList: () => Promise<void>;
    selectedIds: number[]
    onDeletedArticle: () => void
    setSelectedIds: (v: number[]) => void
    setShowCheckBox: () => void
    showCheckBox: boolean

};

const articleSchema = z.object({
    title: z.string().nonempty("Title wajib diisi"),
    categoryId: z.number().min(1, "Kategori wajib dipilih"),
    language: z.enum(["ID", "EN"]),
});

export const Header = ({ getArticleList, onDeletedArticle, selectedIds, setSelectedIds, setShowCheckBox, showCheckBox }: HeaderProps) => {
    useInterceptor();

    const { categories: categoryList } = useGetCategories();

    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [language, setLanguage] = useState<"ID" | "EN">("ID");
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [categoryId, setCategoryId] = useState<number | null>(null);

    const createArticle = async () => {
        setErrorMsg("");
        const parsed = articleSchema.safeParse({ title, categoryId, language });
        if (!parsed.success) {
            setErrorMsg(parsed.error.issues[0].message);
            return;
        }
        try {
            setLoading(true);
            await apiCallBe.post("/article", parsed.data);
            setTitle("");
            setCategoryId(null);
            setLanguage("ID");
            setOpen(false);
            getArticleList();
        } catch (e) {
            console.log(e);
        } finally {
            setLoading(false);
        }
    };



    return (
        <div className="flex justify-between items-center mb-6 flex-col md:flex-row gap-4">
            <h1 className="text-2xl font-semibold">My Articles</h1>

            <div className="flex gap-2">

                <div className="mb-4">
                    <Button variant="default" onClick={() => {
                        setSelectedIds([])
                        setShowCheckBox()
                    }}>
                        {showCheckBox ? <X /> : "Select"}
                    </Button>
                </div>

                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        {/* Delete button */}
                        {selectedIds.length > 0 && (
                            <div className="mb-4">
                                <Button variant="destructive">
                                    Delete ({selectedIds.length})
                                </Button>
                            </div>
                        )}
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>
                                Confirm Delete {selectedIds.length} Article?
                            </AlertDialogTitle>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogAction onClick={onDeletedArticle} className="bg-red-500 hover:bg-red-600">
                                Delete
                            </AlertDialogAction>
                            <AlertDialogCancel onClick={() => setSelectedIds([])}>
                                Cancel
                            </AlertDialogCancel>
                        </AlertDialogFooter>
                    </AlertDialogContent>


                </AlertDialog>


                {/* Dialog Create Article */}
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button className="flex items-center gap-1">
                            <Plus size={16} /> Create Article
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Create New Article</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 pt-4">
                            <div>
                                <label className="text-sm font-medium">Title</label>
                                <Input
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Judul artikel..."
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Category</label>
                                <Select
                                    onValueChange={(v) => setCategoryId(Number(v))}
                                    value={categoryId !== null ? String(categoryId) : undefined}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categoryList.map((c) => (
                                            <SelectItem key={c.id} value={String(c.id)}>
                                                {c.nameEN}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Language</label>
                                <Select onValueChange={(v) => setLanguage(v as "ID" | "EN")} value={language}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Pilih bahasa" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="ID">Indonesia</SelectItem>
                                        <SelectItem value="EN">English</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            {errorMsg && <p className="text-red-500 text-sm">{errorMsg}</p>}
                        </div>
                        <DialogFooter>
                            <Button onClick={createArticle} disabled={loading} className="w-full">
                                {loading ? "Creating..." : "Create"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
};
