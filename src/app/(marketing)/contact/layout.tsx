interface ContactPageProps {
  children: React.ReactNode
}
const ContactPageLayout = ({
  children
}: ContactPageProps) => {
  return (
    <div className="mt-15">
      {children}
    </div>
  );
}

export default ContactPageLayout;