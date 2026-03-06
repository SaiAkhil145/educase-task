import React from "react";
import { Camera } from "lucide-react";

const Profile = () => {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-100">
      <div className="w-[360px] h-[640px] bg-white shadow-lg rounded-md flex flex-col">

        {/* Header */}
        <div className="bg-gray-50 border-b px-5 py-4 font-semibold text-gray-700">
          Account Settings
        </div>

        {/* Profile Section */}
        <div className="p-5">

          <div className="flex items-center gap-4">

            {/* Avatar */}
            <div className="relative">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="profile"
                className="w-16 h-16 rounded-full object-cover"
              />

              {/* Camera Icon */}
              <div className="absolute bottom-0 right-0 bg-blue-600 p-1 rounded-full text-white">
                <Camera size={14} />
              </div>
            </div>

            {/* Name + Email */}
            <div>
              <h3 className="font-semibold text-gray-800">Marry Doe</h3>
              <p className="text-sm text-gray-500">Marry@gmail.com</p>
            </div>

          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 mt-5 leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
            Magna Aliquyam Erat, Sed Diam
          </p>

        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-gray-300 mx-5"></div>

      </div>
    </div>
  );
};

export default Profile;