interface PlanPageProps {
  children: React.ReactNode
}
const PlanPageLayout = ({
  children
}: PlanPageProps) => {
  return (
    <div className="mt-15">
      {children}
    </div>
  );
}

export default PlanPageLayout;