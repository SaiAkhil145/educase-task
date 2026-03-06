import React from "react";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
    const navigate = useNavigate();
  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-100">
      
      {/* Mobile container */}
      <div className="w-90 h-160 bg-white shadow-lg rounded-md flex flex-col justify-end p-6">

        <div className="space-y-3">
          <h2 className="font-bold text-2xl text-gray-800">
            Welcome to PopX
          </h2>

          <p className="text-gray-500 text-sm w-55">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>

          <div className="flex flex-col gap-3 pt-3">
            <button onClick={()=>navigate('/register')} className="bg-linear-to-r from-blue-600 to-blue-500 text-white py-2 rounded-md font-medium cursor-pointer hover:scale-105 transition-all duration-300">
              Create Account
            </button>

            <button onClick={()=>navigate('/login')} className="bg-purple-200 text-blue-900 py-2 rounded-md font-medium cursor-pointer hover:scale-105 transition-all duration-300">
              Already Registered? Login
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Welcome;