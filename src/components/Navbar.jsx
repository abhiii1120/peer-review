import React from "react";

const Navbar = ({ toggle, setToggle }) => {
  return (
    <div className="bg-gradient-to-r from-[#0e0e0e] to-[#1a1a1a] w-full py-3 px-6 flex items-center justify-between border-b border-[#2a2a2a] shadow-xl backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-purple-500/20 rounded-xl blur-sm"></div>
          <div className="relative flex items-center justify-center w-10 h-10 bg-[#2a2a2a] rounded-xl border border-[#444444] shadow-lg">
            <i className="ri-user-star-line text-xl text-amber-400"></i>
          </div>
        </div>
        
        <div className="flex flex-col">
          <h1 className="text-[#f0f0f0] text-xl font-bold tracking-tight">
            Employee<span className="text-amber-400/90">Hub</span>
          </h1>
          <p className="text-[#6b6c6e] text-xs hidden md:block">
            Manage your team efficiently
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
     

        <button
          onClick={() => setToggle((prev) => !prev)}
          className="group relative overflow-hidden bg-gradient-to-r from-[#2a2a2a] to-[#333333] text-[#E4E4E4] px-5 py-2.5 rounded-xl font-medium text-sm hover:from-[#333333] hover:to-[#3a3a3a] transition-all duration-300 border border-[#444444] shadow-lg flex items-center gap-2"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <span className="relative flex items-center gap-2">
            {toggle ? (
              <>
                <i className="ri-add-circle-line text-amber-400 text-lg group-hover:rotate-90 transition-transform duration-300"></i>
                <span className="hidden sm:block">Add Employee</span>
              </>
            ) : (
              <>
                <i className="ri-group-line text-amber-400 text-lg group-hover:scale-110 transition-transform duration-300"></i>
                <span className="hidden sm:block">View Team</span>
              </>
            )}
          </span>
        </button>    
      </div>
    </div>
  );
};

export default Navbar;