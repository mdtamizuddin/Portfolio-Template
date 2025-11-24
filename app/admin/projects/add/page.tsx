/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { Button, Popconfirm, Table } from "antd";

type Project = {
    slug: string;
    title: string;
    description: string;
    tags: string[];
    thumbnail?: string;
    images?: string[];
    technologies?: string[];
    features?: string[];
    github?: string;
    demo?: string;
};

export default function AdminProjectsPage() {
    const [items, setItems] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [formOpen, setFormOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    useEffect(() => {
        (async () => {
            const res = await fetch("/api/projects");
            const data = await res.json();
            setItems(data);
            setLoading(false);
        })();
    }, []);


    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const payload: any = Object.fromEntries(form.entries());

        // Convert comma-separated values → arrays
        const parseArray = (val: any) =>
            String(val || "")
                .split(",")
                .map((s: string) => s.trim())
                .filter(Boolean);

        payload.tags = parseArray(payload.tags);
        payload.technologies = parseArray(payload.technologies);
        payload.features = parseArray(payload.features);

        // Upload thumbnail if selected
        const file = (form.get("file") as File) || null;
        if (file && file.size > 0) {
            const key = `projects/${Date.now()}-${file.name}`;
            const upRes = await fetch("/api/upload-url", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ key, type: file.type }),
            });
            console.log(file)
            const { url, publicUrl } = await upRes.json();
            await fetch(url, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
            payload.thumbnail = publicUrl;
        }

        // Upload additional images
        const images = form.getAll("images") as File[];
        const uploadedImages: string[] = editingProject?.images || [];

        for (const image of images) {
            if (image && image.size > 0) {
                const key = `projects/gallery/${Date.now()}-${image.name}`;
                const upRes = await fetch("/api/upload-url", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ key, type: image.type }),
                });
                const { url, publicUrl } = await upRes.json();
                await fetch(url, { method: "PUT", headers: { "Content-Type": image.type }, body: image });
                uploadedImages.push(publicUrl);
            }
        }

        if (uploadedImages.length > 0) payload.images = uploadedImages;

        // Determine create or update
        const method = editingProject ? "PUT" : "POST";
        const apiUrl = editingProject ? `/api/projects/${editingProject.slug}` : "/api/projects";

        const res = await fetch(`${apiUrl}`, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        if (res.ok) {
            const updated = await res.json();
            setItems((prev) =>
                editingProject ? prev.map((p) => (p.slug === updated.slug ? updated : p)) : [updated, ...prev]
            );
            setFormOpen(false);
            setEditingProject(null);
            (e.target as HTMLFormElement).reset();
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Add New Projects</h2>
            </div>

            <form
                onSubmit={onSubmit}
                className="grid grid-cols-1 gap-4 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm"
            >
                <Input
                    name="slug"
                    label="Slug"
                    required
                    defaultValue={editingProject?.slug}
                    placeholder="unique-slug"
                    disabled={!!editingProject}
                />
                <Input
                    name="title"
                    label="Title"
                    required
                    defaultValue={editingProject?.title}
                    placeholder="Project title"
                />

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-zinc-700">Description</label>
                    <textarea
                        name="description"
                        defaultValue={editingProject?.description}
                        placeholder="Project description"
                        className="min-h-20 rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                    />
                </div>

                {/* Arrays */}
                <Input
                    name="tags"
                    label="Tags"
                    placeholder="comma separated"
                    defaultValue={editingProject?.tags?.join(", ")}
                />
                <Input
                    name="technologies"
                    label="Technologies"
                    placeholder="comma separated"
                    defaultValue={editingProject?.technologies?.join(", ")}
                />
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-zinc-700">Description</label>
                    <textarea
                        name="features"
                        defaultValue={editingProject?.features?.join(", ")}
                        placeholder="Features of the project"
                        className="min-h-20 rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                    />
                </div>
                {/* <textarea
            name="features"
            label="Features"
            placeholder="comma separated"
            defaultValue={editingProject?.features?.join(", ")}
          /> */}

                {/* Links */}
                <Input
                    name="github"
                    label="GitHub Repository"
                    placeholder="https://github.com/..."
                    defaultValue={editingProject?.github}
                />
                <Input
                    name="demo"
                    label="Demo / Live Link"
                    placeholder="https://..."
                    defaultValue={editingProject?.demo}
                />

                {/* Thumbnail */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-zinc-700">Thumbnail</label>
                    {editingProject?.thumbnail && (
                        <Image
                            width={96}
                            height={96}
                            src={editingProject.thumbnail}
                            alt="thumbnail"
                            className="h-24 w-24 rounded-md border object-cover"
                        />
                    )}
                    <input name="file" type="file" accept="image/*" className="placeholder:text-gray-400 text-gray-700  rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>

                {/* Gallery Images */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-zinc-700">Gallery Images</label>
                    {editingProject?.images?.length ? (
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {editingProject.images.map((img, i) => (
                                <div key={i} className="relative">
                                    <div className="text-red-500 bg-black px-2 top-0 left-0 rounded-full cursor-pointer absolute z-10"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setEditingProject((prev) => {
                                                if (!prev) return prev;
                                                const updatedImages = prev.images?.filter((_, idx) => idx !== i) || [];
                                                return { ...prev, images: updatedImages };
                                            });
                                        }}
                                    >
                                        x
                                    </div>
                                    <Image width={80} height={80} src={img} alt="gallery" className="h-20 w-20 rounded-md border object-cover" />
                                </div>
                            ))}
                        </div>
                    ) : null}
                    <input name="images" type="file" accept="image/*" multiple
                        className="placeholder:text-gray-400 text-gray-700  rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <Button htmlType="submit" className="mt-2">
                    {editingProject ? "Update Project" : "Create Project"}
                </Button>
            </form>

        </div>
    );
}


const Input = ({
    name,
    label,
    type = "text",
    defaultValue = "",
    placeholder,
    ...props
}: any) => (
    <div className="flex flex-col gap-1">
        {label && <label className="text-sm font-medium  text-zinc-700">{label}</label>}
        <input
            name={name}
            type={type}
            placeholder={placeholder}
            defaultValue={defaultValue}
            {...props}
            className="rounded-md border placeholder:text-gray-400 text-gray-700 border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
    </div>
);