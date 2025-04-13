interface BlogsPageProps {
  children: React.ReactNode
}
const BlogsPageLayout = ({
  children
}: BlogsPageProps) => {
  return (
    <div className="mt-25">
      {children}
    </div>
  );
}

export default BlogsPageLayout;