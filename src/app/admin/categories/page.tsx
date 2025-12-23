'use client';

import { createCategory, getCategories } from "@/app/actions/common";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [newCatName, setNewCatName] = useState("");
  const [newCatSlug, setNewCatSlug] = useState("");

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  const handleCreate = async () => {
    if (!newCatName || !newCatSlug) return;

    const result = await createCategory({ name: newCatName, slug: newCatSlug });
    if (result.success) {
        toast.success("Category created");
        setNewCatName("");
        setNewCatSlug("");
        getCategories().then(setCategories);
    } else {
        toast.error("Failed to create category");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin: Categories</h1>

      <div className="flex gap-4 mb-8 items-end">
          <div>
              <label className="text-sm font-medium">Name</label>
              <Input value={newCatName} onChange={e => setNewCatName(e.target.value)} placeholder="Productivity" />
          </div>
          <div>
               <label className="text-sm font-medium">Slug</label>
              <Input value={newCatSlug} onChange={e => setNewCatSlug(e.target.value)} placeholder="productivity" />
          </div>
          <Button onClick={handleCreate}>Add Category</Button>
      </div>

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Slug</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((cat) => (
              <TableRow key={cat.id}>
                <TableCell className="font-medium">{cat.name}</TableCell>
                <TableCell>{cat.slug}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
