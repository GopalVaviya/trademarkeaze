interface ServicesPageProps {
  children: React.ReactNode
}
const ServicesPageLayout = ({
  children
}: ServicesPageProps) => {
  return (
    <div className="mt-15">
      {children}
    </div>
  );
}

export default ServicesPageLayout;