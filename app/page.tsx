import Hero from "@/components/hero";
import Stats from "@/components/stats";
import UpcomingEvents from "@/components/UpcomingEvents";
import Services from "@/components/services";
import Testimonials from "@/components/testimonials";
// import Gallery from "@/components/Gallery";
import TeamSlider from "@/components/TeamSlider";




export default function Home() {
  return (
    <>
      <Hero />
      <UpcomingEvents />
      <Stats />
      <Services />
      {/* <Gallery /> */}
      <TeamSlider />
      <Testimonials />
    </>
  );
}
