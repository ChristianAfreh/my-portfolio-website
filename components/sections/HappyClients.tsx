"use client";

import Marquee from "react-fast-marquee";

const brandNames = ["Google", "Dribbble", "LinkedIn", "Amazon", "Medium", "Spotify"];

const HappyClients = () => {
  return (
    <div className="py-10 md:py-25 bg-white content">
      <div className="text-center mb-10">
        <p className="section-title">Happy Clients</p>
        <p className="text-gray-400 text-sm sm:text-lg mt-4">
          Trusted by leading companies worldwide
        </p>
      </div>
      <Marquee gradient={false} speed={50} className="overflow-hidden">
        {brandNames.map((brand, index) => (
          <div
            key={index}
            className="mx-10 sm:mx-20 text-gray-400 text-2xl sm:text-4xl font-bold"
          >
            {brand}
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default HappyClients;
