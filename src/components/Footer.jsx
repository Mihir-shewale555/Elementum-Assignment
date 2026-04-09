import React from "react";
import inverted from "../assets/Ellipse_739.png";
import arrow1 from "../assets/Vector_2518.png";
import arrow2 from "../assets/Vector_2519.png";

const Footer = () => {
  return (
    <div className="mt-[200px] w-full md:h-[94vh] h-[112vh] bg-[#D7EEDD] relative">
      <div className="w-full text-center h-[40vh] flex flex-col items-center">
        <h1 className="text-4xl mt-15">
          Subscribe to
          <br />
          our newsletter
        </h1>
        <p className="text-[10px] mt-5">
          To make your stay special and even morze memorable
        </p>
        <button className="px-5 py-3 rounded-full bg-black text-white text-xs mt-10 hover:bg-red-500 hover:scale-110 transition-all">
          Subcribe Now
        </button>
      </div>
      <hr className="w-[90%] mx-auto bg-gray-100" />

      <div className="w-[90%]  mx-auto md:mt-10 mt-2 md:flex justify-between grid grid-cols-2 mb-5 p-2">
        <div>
          <h1 className="font-bold">Company</h1>
          <ul className="py-4">
            <li className="text-xs py-3 hover:text-blue-400">Home</li>
            <li className="text-xs py-3 hover:text-blue-400">Studio</li>
            <li className="text-xs py-3 hover:text-blue-400">Service</li>
            <li className="text-xs py-3 hover:text-blue-400">Blog</li>
          </ul>
        </div>
        <div>
          <h1 className="font-bold">Terms & Policies</h1>
          <ul className="py-4">
            <li className="text-xs py-3 hover:text-blue-400">Privacy Policy</li>
            <li className="text-xs py-3 hover:text-blue-400">Terms & Conditions </li>
            <li className="text-xs py-3 hover:text-blue-400">Explore</li>
            <li className="text-xs py-3 hover:text-blue-400">Accesibility</li>
          </ul>
        </div>
        <div>
          <h1 className="font-bold">Follow Us</h1>
          <ul className="py-4">
            <li className="text-xs py-3 hover:text-blue-400">Instagram</li>
            <li className="text-xs py-3 hover:text-blue-400">LinkedIn</li>
            <li className="text-xs py-3 hover:text-blue-400">Youtube </li>
            <li className="text-xs py-3 hover:text-blue-400">Twitter</li>
          </ul>
        </div>
        <div>
          <h1 className="font-bold">Address</h1>
          <ul className="py-4">
            <li className="text-xs py-3 hover:text-blue-400">
              1498w Fluton ste, STE
              <br /> 2D Chicgo, IL 63867.
            </li>
            <li className="text-xs py-3 hover:text-blue-400">(123) 456789000</li>
            <li className="text-xs py-3 hover:text-blue-400">info@elementum.com </li>
          </ul>
        </div>
      </div>
      <p className="text-xs text-center md:mt-20 mt-2">
        ©2023 Elementum. All rights reserved
      </p>
      <div className="absolute top-20 right-20 w-[100px] md:block hidden">
        <img src={inverted} alt="" className="w-full" />
      </div>
      <div className="absolute top-0 left-170 w-[80px]">
        <img src={arrow1} alt="" className="w-full"/>
      </div>
      <div className="absolute top-0 w-[80px] left-160">
        <img src={arrow2} alt="" className="w-full"/>
      </div>
    </div>
  );
};

export default Footer;
