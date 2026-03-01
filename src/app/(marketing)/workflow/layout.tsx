interface WorkflowPageProps {
  children: React.ReactNode;
}

const WorkflowPageLayout = ({ children }: WorkflowPageProps) => {
  return (
    <div className="min-h-screen w-full pt-14 sm:pt-16 md:pt-20">
      {children}
    </div>
  );
};

export default WorkflowPageLayout;
