"use client";

import { useCallback, useEffect, useState } from "react";
import AdminHeader from "./_components/admin-header";
import { FormInput, FormTextarea } from "./_components/form-field";
import { Button } from "@/components/ui/button";
import {
  PenLine,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  BookOpen,
} from "lucide-react";

interface Blog {
  _id: string;
  title: string;
  description: string;
  content: string;
  author: string;
  published: boolean;
  createdAt: string;
}

interface BlogForm {
  title: string;
  description: string;
  content: string;
  author: string;
  published: boolean;
}

const emptyForm: BlogForm = {
  title: "",
  description: "",
  content: "",
  author: "Staff Writer",
  published: false,
};

export default function AdminPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [adminEmail, setAdminEmail] = useState("");
  const [form, setForm] = useState<BlogForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchBlogs = useCallback(async () => {
    const response = await fetch("/api/blogs?all=true");
    if (response.status === 401) {
      window.location.href = "/admin/login";
      return;
    }
    const data = await response.json();
    if (response.ok) {
      setBlogs(data.blogs);
    }
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const [meRes] = await Promise.all([
          fetch("/api/auth/me"),
          fetchBlogs(),
        ]);
        if (meRes.status === 401) {
          window.location.href = "/admin/login";
          return;
        }
        const meData = await meRes.json();
        if (meData.authenticated) {
          setAdminEmail(meData.admin.email);
        }
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [fetchBlogs]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  const handleEdit = (blog: Blog) => {
    setForm({
      title: blog.title,
      description: blog.description,
      content: blog.content || "",
      author: blog.author || "Staff Writer",
      published: blog.published,
    });
    setEditingId(blog._id);
    setShowForm(true);
    setError("");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this blog post?")) return;

    const response = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
    if (response.status === 401) {
      window.location.href = "/admin/login";
      return;
    }
    if (response.ok) {
      await fetchBlogs();
      if (editingId === id) resetForm();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSaving(true);

    try {
      const url = editingId ? `/api/blogs/${editingId}` : "/api/blogs";
      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.status === 401) {
        window.location.href = "/admin/login";
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to save blog");
        return;
      }

      await fetchBlogs();
      resetForm();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 border-2 border-blue-900/30 border-t-blue-900 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <AdminHeader email={adminEmail} />

      <div className="container mx-auto px-6 lg:px-8 py-10 md:py-14">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-orange-500 mb-3 bg-orange-50 py-1.5 px-4 rounded-full">
              <PenLine size={18} strokeWidth={2.5} />
              <div className="text-sm font-bold uppercase tracking-wider">Manage Blog</div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-blue-950 tracking-tight">
              Blog Posts
            </h1>
            <p className="text-gray-600 mt-2">
              Create, edit, and publish rich blog articles inside your website.
            </p>
          </div>

          {!showForm && (
            <Button
              onClick={() => {
                setForm(emptyForm);
                setEditingId(null);
                setShowForm(true);
              }}
              className="rounded-xl bg-gradient-to-r from-blue-900 to-blue-950 hover:shadow-lg hover:shadow-blue-900/20"
            >
              <Plus size={18} />
              New Blog Post
            </Button>
          )}
        </div>

        {showForm && (
          <div className="backdrop-blur-sm bg-white/80 rounded-3xl shadow-xl border border-white p-6 md:p-8 mb-8 opacity-0 animate-fade-in" style={{ animationFillMode: "forwards" }}>
            <h2 className="text-xl font-bold text-blue-950 mb-6">
              {editingId ? "Edit Blog Post" : "Create Blog Post"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <FormInput
                label="Title"
                name="title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Blog title"
                required
              />

              <FormInput
                label="Short Description (Hook/Summary)"
                name="description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Write a short summary hook..."
                required
              />

              <FormInput
                label="Author By"
                name="author"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                placeholder="e.g. Legal Consultant / Staff Writer"
                required
              />

              <FormTextarea
                label="Full Blog Article Content"
                name="content"
                value={form.content}
                onChange={(e) =>
                  setForm({ ...form, content: e.target.value })
                }
                placeholder="Write the full content body of the blog post. Separating paragraphs with double newlines is recommended."
                rows={10}
                required
              />

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) =>
                    setForm({ ...form, published: e.target.checked })
                  }
                  className="w-4 h-4 rounded border-gray-300 text-blue-900 focus:ring-orange-300/20"
                />
                <span className="text-sm font-medium text-gray-700">
                  Published (visible on public blog page)
                </span>
              </label>

              {error && (
                <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <Button
                  type="submit"
                  disabled={isSaving}
                  className="rounded-xl bg-gradient-to-r from-blue-900 to-blue-950"
                >
                  {isSaving
                    ? "Saving..."
                    : editingId
                      ? "Update Blog"
                      : "Create Blog"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                  className="rounded-xl"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        <div className="space-y-4">
          {blogs.length === 0 ? (
            <div className="backdrop-blur-sm bg-white/80 rounded-3xl shadow-lg border border-white p-10 text-center">
              <BookOpen className="mx-auto text-gray-300 mb-4" size={48} />
              <h3 className="text-lg font-bold text-blue-950 mb-2">
                No blog posts yet
              </h3>
              <p className="text-gray-600">
                Create your first blog post to get started.
              </p>
            </div>
          ) : (
            blogs.map((blog) => (
              <div
                key={blog._id}
                className="backdrop-blur-sm bg-white/80 rounded-3xl shadow-lg border border-white p-6 md:p-8 hover:shadow-xl transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      {blog.published ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
                          <Eye size={12} />
                          Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full">
                          <EyeOff size={12} />
                          Draft
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100/50">
                        By {blog.author || "Staff Writer"}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-blue-950 mb-2">
                      {blog.title}
                    </h3>
                    <p className="text-gray-600 line-clamp-2">
                      {blog.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(blog)}
                      className="rounded-xl"
                    >
                      <Pencil size={14} />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(blog._id)}
                      className="rounded-xl text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={14} />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
