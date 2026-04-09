import React, { useState } from "react";
import { LiaGripLinesSolid } from "react-icons/lia";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const [open, setOpen] = useState(true);

  return (
    <>
      <div className="w-full h-16 lg:px-6 lg:py-4 flex justify-between items-center">
        <div className="text-2xl px-3 ">
          <h1 className="cursor-pointer">Elementum</h1>
        </div>
        <div>
          <ul className="hidden md:flex justify-center items-center lg:gap-10 md:gap-5 lg:text-xl md:text-sm">
            <li className="hover:text-blue-400 cursor-pointer">Home</li>
            <li className="hover:text-blue-400 cursor-pointer">Studio</li>
            <li className="hover:text-blue-400 cursor-pointer">Services</li>
            <li className="hover:text-blue-400 cursor-pointer">Contact</li>
            <li className="hover:text-blue-400 cursor-pointer">FAQS</li>
          </ul>
        </div>
        <div className=" cursor-pointer">
          <LiaGripLinesSolid size={35} onClick={()=>setOpen(!open)}/>
        </div>
      </div>

      {/* <div
        className={`fixed top-0 right-0 w-screen h-screen lg:w-[0px] bg-white shadow-xl z-100 ${open ? "-translate-x-full" : "translate-x-0"}`}
      >
        <div className=" flex justify-between p-10">
          <h1 className="text-3xl">Menu Section</h1>
          <RxCross2 size={30} onClick={() => setOpen(!open)} className="-px-3 cursor-pointer" />
        </div>
        <div>
          <ul className="w-full text-center">
            <li className="text-3xl mt-10 hover:bg-gray-200 py-2 w-full">Home</li>
            <li className="text-3xl mt-10 hover:bg-gray-200 py-2">Studio</li>
            <li className="text-3xl mt-10 hover:bg-gray-200 py-2">Services</li>
            <li className="text-3xl mt-10 hover:bg-gray-200 py-2">Contact</li>
            <li className="text-3xl mt-10 hover:bg-gray-200 py-2">FAQs</li>
          </ul>
        </div>
      </div> */}
    </>
  );
};

export default Navbar;
