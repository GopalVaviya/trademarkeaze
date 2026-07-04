"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, User, ShieldAlert, Sparkles, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

interface Blog {
  _id: string;
  title: string;
  description: string;
  content: string;
  author: string;
  published: boolean;
  createdAt: string;
}

interface RouteParams {
  params: Promise<{ id: string }>;
}

export default function BlogDetailPage({ params }: RouteParams) {
  const { id } = use(params);
  const [blog, setBlog] = useState<Blog | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/blogs/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Blog post not found");
        return res.json();
      })
      .then((data) => {
        if (data.blog) {
          setBlog(data.blog);
        }
      })
      .catch((err) => {
        setError(err.message || "Failed to load blog post");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#051b30] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 border-4 border-[#e1af7e]/20 border-t-[#e1af7e] rounded-full animate-spin" />
          <p className="text-gray-400 font-semibold animate-pulse">Loading article...</p>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-[#051b30] flex items-center justify-center p-6">
        <div className="backdrop-blur-sm bg-white/80 rounded-3xl shadow-xl border border-white p-8 max-w-md w-full text-center">
          <ShieldAlert className="mx-auto text-red-500 mb-4" size={48} />
          <h2 className="text-2xl font-bold text-[#051b30] mb-2">Error Loading Blog</h2>
          <p className="text-gray-600 mb-6">{error || "The requested blog post could not be found."}</p>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#051b30] to-[#0e3d63] text-white font-bold hover:shadow-lg transition-all"
          >
            <ArrowLeft size={16} /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  // Handle line break to paragraphs safely
  const paragraphs = blog.content ? blog.content.split(/\n\n+/).filter(p => p.trim()) : [];

  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-gradient-to-b from-blue-50/20 via-orange-50/5 to-white/10 pb-20 md:pb-28">
      
      {/* Blog post hero section matching the branding */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-[#051b30] via-[#092942] to-[#0e3d63] text-blue-300 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-15 pointer-events-none"></div>
        <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-[#e1af7e]/5 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-[10%] left-[10%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px] animate-pulse"></div>

        <div className="container px-4 sm:px-6 lg:px-8 mx-auto relative z-10 max-w-4xl">
          {/* Back link */}
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#e1af7e] hover:text-[#f0d4b4] transition-colors mb-8 group"
          >
            <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" />
            Back to Insights
          </Link>

          {/* Badges line */}
          <div className="flex flex-wrap items-center gap-3 text-xs mb-6 font-semibold">
            <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-white px-3 py-1.5 rounded-full border border-white/10">
              <Calendar size={13} className="text-[#e1af7e]" />
              <span>
                {new Date(blog.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md text-white px-3 py-1.5 rounded-full border border-white/10">
              <User size={13} className="text-[#e1af7e]" />
              <span>By {blog.author || "Staff Writer"}</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6">
            {blog.title}
          </h1>

          <p className="text-lg md:text-xl text-blue-100/80 leading-relaxed border-l-2 border-[#e1af7e] pl-4 italic">
            {blog.description}
          </p>
        </div>
      </section>

      {/* Main post contents container */}
      <section className="container px-4 sm:px-6 lg:px-8 mx-auto -mt-10 relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="backdrop-blur-sm bg-white/95 rounded-3xl shadow-xl border border-white p-8 md:p-12"
        >
          {/* Header icon decoration */}
          <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest mb-8 pb-4 border-b border-gray-100">
            <BookOpen size={14} className="text-[#e1af7e]" />
            <span>Article</span>
          </div>

          {/* Formatted body paragraph content */}
          <div className="prose max-w-none text-[#051b30]">
            {paragraphs.length > 0 ? (
              paragraphs.map((para, index) => (
                <p
                  key={index}
                  className="text-gray-700 leading-relaxed text-base md:text-lg mb-6 whitespace-pre-wrap font-normal"
                >
                  {para}
                </p>
              ))
            ) : (
              <p className="text-gray-700 leading-relaxed text-base md:text-lg whitespace-pre-wrap font-normal">
                {blog.content}
              </p>
            )}
          </div>

          {/* Bottom branding footer */}
          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-[#e1af7e]" />
              <span className="text-sm font-semibold text-gray-500">Need help protecting your brand?</span>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-[#e1af7e] to-[#d39b6b] hover:from-[#d39b6b] hover:to-[#e1af7e] text-[#051b30] font-bold shadow-md hover:shadow-lg transition-all"
            >
              Contact Our Experts
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
