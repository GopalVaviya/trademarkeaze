import Heroes from "./_components/heroes";
import OurClient from "./_components/our-client";
import Plans from "./_components/plans";
import Process from "./_components/process";

const Home = () => {
  return ( 
    <div className="mt-10">
      <Heroes />
      <Process />
      <Plans />
      <OurClient />
    </div>
  );
}
 
export default Home;