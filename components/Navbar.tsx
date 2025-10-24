import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center justify-center bg-white text-black shadow-sm">
      <div className=" w-[60%] flex items-center justify-between p-3 ">
        <img src="https://jeetsarthi.com/wp-content/uploads/2025/09/jeet-sarthi-logo-web.svg" alt="JeetSarthi" className="h-23" />
        <div className="w-[19%]">
            <h3  className="ml-32 text-xs">Powered By</h3>
            <img src="https://jeetsarthi.com/wp-content/uploads/2025/09/5-1024x303.png" alt=""  className="h-10 ml-17"/>
        </div>
      </div>

      <button className="md:hidden bg-blue-600 text-white px-3 py-1 rounded">Menu</button>
    </nav>
  );
};

export default Navbar;
