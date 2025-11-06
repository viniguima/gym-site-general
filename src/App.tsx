import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { ClassSchedule } from "./components/ClassSchedule";
import { MembershipPlans } from "./components/MembershipPlans";
import { PhotoGallery } from "./components/PhotoGallery";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <div id="classes">
        <ClassSchedule />
      </div>
      <div id="plans">
        <MembershipPlans />
      </div>
      <div id="gallery">
        <PhotoGallery />
      </div>
      <div id="contact">
        <Footer />
      </div>
    </div>
  );
}
