import Navbar from "./_components/navbar";
import Footer from "./_components/footer";

interface HomePageProps {
  children: React.ReactNode
}
const HomePageLayout = ({
  children
}: HomePageProps) => {
  return ( 
    <main className="h-full">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
}
 
export default HomePageLayout;