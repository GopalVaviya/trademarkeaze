interface AboutPageProps {
  children: React.ReactNode
}
const AboutPageLayout = ({
  children
}: AboutPageProps) => {
  return (
    <div className="mt-25">
      {children}
    </div>
  );
}

export default AboutPageLayout;