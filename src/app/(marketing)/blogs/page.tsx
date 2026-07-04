"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { PenLine, Calendar, ChevronRight, BookOpen } from "lucide-react";
import BlogSkeleton from "../_components/skeletons/blog-skeleton";
import { motion, AnimatePresence } from "framer-motion";

interface Blog {
  _id: string;
  title: string;
  description: string;
  content: string;
  author: string;
  published: boolean;
  createdAt: string;
}

interface BlogCardProps {
  blog: Blog;
}

const BlogCard = ({ blog }: BlogCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 25; 
    const rotateY = (centerX - x) / 25;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px) scale(1.02)`;
  };
  
  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)';
    setIsHovered(false);
  };

  return (
    <Link href={`/blogs/${blog._id}`} className="block h-full cursor-pointer">
      <div
        ref={cardRef}
        className={`group relative h-full overflow-hidden rounded-2xl backdrop-filter backdrop-blur-sm bg-gradient-to-br from-white/95 via-white/90 to-white/80 shadow-xl border border-white/20 transition-all duration-500 hover:shadow-2xl hover:border-orange-300/30 ${isHovered ? 'border-orange-300/30' : ''}`}
        style={{ 
          transformStyle: "preserve-3d",
          transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
      >
        <div className="absolute inset-0 bg-grid-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="absolute -top-px left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-orange-300/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-40 h-40 bg-gradient-to-br from-blue-400/10 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-40 h-40 bg-gradient-to-tr from-orange-300/30 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-orange-300/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

        <div className="relative z-10 flex flex-col h-full p-6 sm:p-8">
          {/* Metadata Line */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-5 font-semibold">
            <div className="flex items-center gap-1.5 bg-[#051b30]/5 text-[#051b30] px-3.5 py-1.5 rounded-full border border-[#051b30]/10">
              <Calendar size={13} className="text-[#e1af7e]" />
              <span>
                {new Date(blog.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-4 text-center md:text-left group-hover:text-blue-800 transition-colors duration-300 relative">
            {blog.title}
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-orange-300 to-orange-300/50 group-hover:w-[40%] transition-all duration-700 ease-out"></span>
          </h3>
          
          <p className="text-sm sm:text-base text-gray-600 group-hover:text-gray-700 transition-colors duration-300 mb-8 text-center md:text-left flex-grow leading-relaxed line-clamp-3">
            {blog.description}
          </p>

          <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
            {/* Classy Author Initials badge */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#051b30] to-[#0e3d63] text-white flex items-center justify-center font-bold text-sm shadow-[0_3px_10px_rgba(5,27,48,0.15)] group-hover:shadow-[#e1af7e]/20 transition-all duration-300">
                {(blog.author || "S")[0].toUpperCase()}
              </div>
              <div className="text-left">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-none mb-1">Author</p>
                <p className="text-xs text-[#051b30] font-bold leading-none">{blog.author || "Staff Writer"}</p>
              </div>
            </div>

            <div className={`mt-auto flex items-center gap-2 text-orange-400 font-medium opacity-0 group-hover:opacity-100 transform ${isHovered ? 'translate-y-0 translate-x-1' : 'translate-y-2'} transition-all duration-500 justify-center md:justify-start`}>
              <span>Read Article</span>
              <ChevronRight size={16} className={`transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[60px] border-r-[60px] border-b-transparent border-r-white/0 group-hover:border-r-orange-300/10 transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
      </div>
    </Link>
  );
};

const BlogsPage = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        if (data.blogs) {
          setBlogs(data.blogs);
        }
      })
      .catch((err) => console.error("Error loading blogs", err))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <BlogSkeleton />;

  return (
    <div className="w-full overflow-x-hidden bg-gradient-to-b from-blue-50/20 via-orange-50/5 to-white/10">
      
      {/* Hero section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-[#051b30] via-[#092942] to-[#0e3d63] text-blue-300 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-15 pointer-events-none"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-[#e1af7e]/10 rounded-full blur-[180px] animate-pulse"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px] animate-pulse"></div>

        <div className="container px-4 sm:px-6 lg:px-8 mx-auto text-center relative z-10">
          <div className="inline-flex mx-auto gap-3 items-center bg-white/10 backdrop-blur-md rounded-full px-5 py-2 shadow-lg border border-white/10 mb-6 transform hover:scale-105 transition-transform duration-300">
            <div className="p-1.5 rounded-full bg-[#e1af7e]/20">
              <PenLine className="text-[#e1af7e]" size={16} strokeWidth={2.5} />
            </div>
            <div className="text-sm font-semibold uppercase tracking-wider text-white">Insightful Reads & Guidance</div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold leading-none tracking-tight mb-6">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
              Our Intellectual Property
            </span>
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#e1af7e] to-[#f0d4b4]">
              Blog & Insights
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-blue-100/90 leading-relaxed max-w-2xl mx-auto">
            Stay ahead with professional advice on trademarks, brand protection, copyrights, design rights, and business standards.
          </p>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="container px-4 sm:px-6 lg:px-8 mx-auto py-16 md:py-24 relative z-10">
        {blogs.length === 0 ? (
          <div className="backdrop-blur-sm bg-white/70 rounded-3xl shadow-lg border border-white p-16 text-center max-w-2xl mx-auto">
            <BookOpen className="mx-auto text-gray-300 mb-4 animate-pulse" size={48} />
            <h2 className="text-xl font-bold text-[#051b30] mb-2">
              No posts found
            </h2>
            <p className="text-gray-500">
              Check back soon for new content about trademarks and brand protection.
            </p>
          </div>
        ) : (
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {blogs.map((blog) => (
                <BlogCard key={blog._id} blog={blog} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </div>
  );
};

export default BlogsPage;
