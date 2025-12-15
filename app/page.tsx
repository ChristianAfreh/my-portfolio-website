import Introduction from "@/components/sections/Introduction";
import Profile from "@/components/sections/Profile";
import WorkProcess from "@/components/sections/WorkProcess";
import Portfolio from "@/components/sections/Portfolio";
import WorkTogether from "@/components/sections/WorkTogether";
import Blog from "@/components/sections/Blog";
import Profession from "@/components/sections/Profession";
import HappyClients from "@/components/sections/HappyClients";
import Testimonial from "@/components/sections/Testimonial";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="relative">
      <div className="introduction-profile-background">
        <div className="content">
          <Introduction />
          <Profile />
        </div>
      </div>
      <div className="bg-soft-white pt-30">
        <WorkProcess />
      </div>
      <Portfolio />
      <div className="bg-gray-900">
        <WorkTogether />
      </div>
      <div className="blog-background">
        <Blog />
      </div>
      <div className="bg-soft-white">
        <Profession />
      </div>
      <HappyClients />
      <Testimonial />
      <Contact />
    </div>
  );
}
