import React from "react";
import arrow from "../assets/arrow.webp";

const OfferSection = () => {
  return (
    <div className="w-full mt-30">
      <div className="md:w-[33%]  text-center w-full">
        <h1 className="text-4xl">
          What we{" "}
          <span className="inline-block bg-green-200 rounded-full px-2">
            can
          </span>
          <br /> offer you!
        </h1>
      </div>
      <div className="mt-[50px] w-full mb-10">
        <hr className="w-[88%] bg-gray-100 mx-auto" />
        <div className="w-[88%]  mx-auto mt-8 flex">
          <div className="md:w-[25%] flex justify-center items-center text-[10px]">
            Office of multiple <br />
            interest of content
          </div>
          <div className="md:w-[55%]  md:text-3xl flex items-center justify-center text-[14px] text-center">
            Colaborative & partnership
          </div>
          <div className="text-xs flex justify-center items-center">
            <img
              src={arrow}
              className="inline-block transform rotate-180 w-[100px] mx-1"
            />
          </div>
        </div>
        <hr className="w-[88%] bg-gray-100 mx-auto mt-8" />
        <div className="w-[88%]  mx-auto mt-8 flex">
          <div className="md:w-[25%] w-[15%]  flex justify-center items-center text-center text-[10px] p-2">
            OThe hanger US Air force digital experimental
          </div>
          <div className="md:w-[55%] w-[95%]  md:text-3xl flex md:items-center md:justify-center items-center justify-center text-[14px] text-center">
            We talk about our weight
          </div>
          <div className="text-xs flex justify-center items-center">
            <img
              src={arrow}
              className="inline-block transform rotate-180 w-[100px] mx-1"
            />
          </div>
        </div>
        <hr className="w-[88%] bg-gray-100 mx-auto mt-8" />
        <div className="w-[88%]  mx-auto mt-8 flex">
          <div className="w-[25%]  flex justify-center items-center text-center text-[10px] ">
            Delta faucet content, social, digital
          </div>
          <div className="md:w-[55%] w-[65%] md:text-3xl flex items-center justify-center text-[14px] text-center">
            Piloting digital confidence
          </div>
          <div className="text-xs flex justify-center items-center">
            <img
              src={arrow}
              className="inline-block transform rotate-180 w-[100px] mx-1"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferSection;
