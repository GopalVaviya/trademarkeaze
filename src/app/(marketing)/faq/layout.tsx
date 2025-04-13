interface FaqPageProps {
  children: React.ReactNode
}
const FaqPageLayout = ({
  children
}: FaqPageProps) => {
  return (
    <div className="mt-15">
      {children}
    </div>
  );
}

export default FaqPageLayout;