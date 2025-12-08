"use client";

import { useState, useEffect } from "react";
import { apiCallBe } from "@/lib/axios/config";
import { useInterceptor } from "@/lib/axios/interceptors";
import { z } from "zod";

export const calendarSchema = z.object({
    src: z
        .string()
        .url()
        .refine(
            (url) => {
                try {
                    const parsed = new URL(url);
                    return parsed.hostname === "calendar.google.com";
                } catch {
                    return false;
                }
            },
            {
                message: "URL harus berasal dari domain calendar.google.com",
            }
        ),
    name: z.string(),
});



import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash, Plus, Edit } from "lucide-react";
import { CalendarSkeleton } from "@/features/calendar/CalendarSkeletor";

type Calendar = {
    id: number;
    name: string;
    src: string;
};

const CalendarPage = () => {
    useInterceptor();

    const [calendars, setCalendars] = useState<Calendar[]>([]);
    const [selectedCalendar, setSelectedCalendar] = useState<Calendar | null>(null);
    const [openDialog, setOpenDialog] = useState(false);
    const [formData, setFormData] = useState({ name: "", src: "" });
    const [formError, setFormError] = useState<{ name?: string; src?: string }>({});
    const [loading, setLoading] = useState(false)

    // GET calendars
    const getCalendarList = async () => {
        try {
            setLoading(true)
            const { data } = await apiCallBe.get("/asset/calendar");
            setCalendars(data.result.data);
            console.log(data)
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false)
        }
    };

    useEffect(() => {
        const get = () => {
            getCalendarList();
        }
        get()
    }, []);

    // Handle input change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // CREATE or UPDATE
    const handleSubmit = async () => {
        // Validasi Zod
        const result = calendarSchema.safeParse(formData);
        if (!result.success) {
            console.error(result.error);
            ;

            setFormError(result.error);
            return;
        }

        try {
            if (selectedCalendar) {
                await apiCallBe.patch(`/asset/calendar/${selectedCalendar.id}`, formData);
            } else {
                await apiCallBe.post("/asset/calendar", formData);
            }
            setOpenDialog(false);
            setFormData({ name: "", src: "" });
            setSelectedCalendar(null);
            setFormError({});
            getCalendarList();
        } catch (error) {
            console.log(error);
        }
    };

    // DELETE
    const deleteCalendar = async (id: number) => {
        try {
            await apiCallBe.delete(`/asset/calendar/${id}`);
            getCalendarList();
        } catch (error) {
            console.log(error);
        }
    };

    // Edit
    const editCalendar = (calendar: Calendar) => {
        setSelectedCalendar(calendar);
        setFormData({ name: calendar.name, src: calendar.src });
        setFormError({});
        setOpenDialog(true);
    };

    return (
        <div className="max-w-7xl w-full mx-auto px-4 py-16 md:py-8">

            {/* Dialog */}
            <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                <DialogTrigger asChild>
                    <Button className="mb-4 flex items-center gap-2">
                        <Plus size={16} /> Add Calendar
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>{selectedCalendar ? "Edit Calendar" : "Add Calendar"}</DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>Name</Label>
                            <Input name="name" value={formData.name} onChange={handleChange} />
                            {formError.name && <p className="text-red-500 text-sm">{formError.name}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label>Google Calendar URL</Label>
                            <Input name="src" value={formData.src} onChange={handleChange} />
                            {formError.src && <p className="text-red-500 text-sm">{formError.src}</p>}
                        </div>

                        <DialogFooter>
                            <Button onClick={handleSubmit}>
                                {selectedCalendar ? "Update" : "Create"}
                            </Button>
                        </DialogFooter>
                    </div>
                </DialogContent>
            </Dialog>

            {/* DESKTOP TABLE */}
            <div className="hidden md:block px-4">
                <Table className="w-full">
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>URL</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {calendars.map((calendar) => (
                            <TableRow key={calendar.id}>
                                <TableCell>{calendar.name}</TableCell>
                                <TableCell>
                                    <a href={calendar.src} target="_blank" className="text-blue-500 underline">
                                        View
                                    </a>
                                </TableCell>
                                <TableCell className="flex gap-2">
                                    <Button variant="outline" size="sm" onClick={() => editCalendar(calendar)}>
                                        <Edit size={16} />
                                    </Button>

                                    <Button variant="destructive" size="sm" onClick={() => deleteCalendar(calendar.id)}>
                                        <Trash size={16} />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* MOBILE LIST */}
            <div className="space-y-4 md:hidden">

                {
                    calendars.length ? <>
                        {calendars.map((calendar) => (
                            <div
                                key={calendar.id}
                                className="border rounded-lg p-4 shadow-sm bg-white"
                            >
                                <p className="font-semibold text-lg">{calendar.name}</p>

                                <div className="mt-2">
                                    <a
                                        href={calendar.src}
                                        target="_blank"
                                        className="text-blue-500 underline break-all"
                                    >
                                        view
                                    </a>
                                </div>

                                <div className="flex gap-2 mt-4">
                                    <Button variant="outline" size="sm" onClick={() => editCalendar(calendar)} className="flex-1">
                                        <Edit size={16} />
                                        Edit
                                    </Button>

                                    <Button variant="destructive" size="sm" onClick={() => deleteCalendar(calendar.id)} className="flex-1">
                                        <Trash size={16} />
                                        Delete
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </> :
                        <>
                            {loading ? <CalendarSkeleton /> : <span>No Calendar Found </span>}
                        </>
                }

            </div>

        </div>

    );
};

export default CalendarPage;
