import React from "react";
import image1 from "../assets/Ellipse_263.png";
import image2 from "../assets/Ellipse_266.png";
import image3 from "../assets/Ellipse_268.png";
import image4 from "../assets/Ellipse_267.png";
import image5 from "../assets/Ellipse_270.png";
import image6 from "../assets/Ellipse_264.png";
import image7 from "../assets/Ellipse_265.png";
import image8 from "../assets/Ellipse_269.png";
import comma1 from "../assets/comma.png";
import comma2 from "../assets/comma2.png";
import { motion } from "motion/react";

const Testimonial2 = () => {
  return (
    <div className="max-w-[90%] mx-auto mt-[150px] md:flex flex-col md:flex-row">
      <motion.div
        className="md:max-w-[15%]  md:h-[500px]  flex md:flex-col flex-row h-[100px] w-full relative"
        initial={{
          x: 300,
        }}
        animate={{
          x: 0,
        }}
        transition={{
          duration: 1,
        }}
      >
        <img src={image1} alt="" className="md:w-[120px] w-[100px]" />
        <img src={image2} alt="" className="md:w-[100px] w-[100px]" />
        <img src={image3} alt="" className="md:w-[200px] w-[100px] md:pl-10" />
        <img src={image4} alt="" className="md:w-[140px] w-[100px]" />
      </motion.div>
      <div className=" p-5 md:w-[80%] w-full md:mt-10 flex  flex-col justify-center items-center">
        <motion.div
          className="md:w-full w-screen text-center md:text-4xl text-xl "
          initial={{
            x: -300,
          }}
          animate={{
            x: 0,
          }}
          transition={{
            duration: 1,
          }}
        >
          <h1>
            <span className="bg-green-200 rounded-full inline-block px-2">
              What
            </span>{" "}
            our customer
            <br />
            says About Us
          </h1>
        </motion.div>
        <motion.div
          className="md:w-[40%]  shadow-md p-4 mt-5 mx-auto rounded-xl bg-[#D7EEDD] md:text-xxl text-xs"
          initial={{
            x: -300,
          }}
          animate={{
            x: 0,
          }}
          transition={{
            duration: 1,
          }}
        >
          <img src={comma1} alt="" className="inline-block w-[40px] p-1" />
          Elementum delivered the site with inthe timeline
          <br />
          as they requested. Inthe end, the client found a 50% <br />
          increase in traffic with in days since its launch. They
          <br />
          also had an impressive ability to use technologies that
          <br />
          the company hasn`t used, which have also proved to
          <br />
          be easy to use and reliable
          <img src={comma2} alt="" className="inline-block w-[40px] px-1 " />
        </motion.div>
      </div>
      <motion.div
        className="md:max-w-[15%]  md:h-[500px]   flex md:flex-col flex-row h-[100px] w-full"
        initial={{
          x: 300,
        }}
        animate={{
          x: 0,
        }}
        transition={{
          duration: 1,
        }}
      >
        <img src={image5} alt="" className="mt-5 ml-5 md:w-[100px] w-[100px]" />
        <img src={image6} alt="" className="mt-5 ml-5 md:w-[80px] w-[100px]" />
        <img src={image7} alt="" className="mt-5 ml-5 md:w-[150px] w-[100px] " />
        <img src={image8} alt="" className="mt-5 ml-5 md:w-[120px] w-[100px]" />
      </motion.div>
    </div>
  );
};

export default Testimonial2;
