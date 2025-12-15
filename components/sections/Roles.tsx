"use client";

import { useState } from "react";

interface RolesProps {
  role: {
    id: number;
    title: string;
    description: string;
  };
}

const Roles = ({ role }: RolesProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="py-6 px-4 xs:px-6 sm:p-8 mb-6 bg-white rounded-xl hover:shadow-2xl shadow-gray-300 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-8 h-8 sm:w-10 sm:h-10 center rounded-md shrink-0 transition-all duration-300 ${
            isHovered ? "bg-picto-primary" : "bg-[#EDD8FF80]"
          }`}
        >
          <span
            className={`text-lg sm:text-xl font-semibold ${
              isHovered ? "text-white" : "text-picto-primary"
            }`}
          >
            {role.id}
          </span>
        </div>
        <div>
          <h3 className="text-lg sm:text-xl font-semibold mb-3">{role.title}</h3>
          <p className="text-[14px] sm:text-[16px] text-gray-600">
            {role.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Roles;
