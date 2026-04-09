import React from "react";
import moon from "../assets/moon.png";
import line1 from "../assets/line1.png";
import line2 from "../assets/line11.png";
import image1 from "../assets/image.png";
import { motion } from "motion/react";

const Banner = () => {
  return (
    <div className="relative mt-10 w-full h-auto">
      <motion.div
        className="lg:text-6xl lg:w-[800px] md:w-[400px] mx-auto text-center md:leading-15 md:text-3xl w-[320px] text-xl"
        initial={{
          x: -500,
        }}
        animate={{
          x: 0,
        }}
        transition={{ duration: 1, ease: "anticipate" }}
      >
        The thinkers and doers were ch
        <span className="sm:inline-block bg-pink-300 rounded-full">
          anging
        </span>{" "}
        the{" "}
        <span className="bg-green-300 rounded-full px-2 sm:inline-block">
          status
        </span>{" "}
        Quo with
      </motion.div>
      <motion.div
        className="absolute lg:w-[80px] lg:right-65 lg:top-25 md:right-25 md:top-22 md:w-[60px] w-[40px] top-10 right-3 "
        initial={{
          x: 300,
        }}
        animate={{
          x: 0,
          rotate: 360,
        }}
        transition={{
          duration: 1,
        }}
      >
        <img src={moon} alt="" className="w-full" />
      </motion.div>
      <motion.div
        className="text-xs max-w-[680px] text-center mx-auto mt-5 p-5"
        initial={{
          y: 200,
        }}
        animate={{
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
      >
        we are a team of startegists , designers ,coummicators.Together,
        <br />
        we believe that progress only happens when you refuse to pray things
        safe.
      </motion.div>
      <div className="lg:w-[70px] sm:w-[30px] absolute md:top-39 top:75">
        <img src={line1} alt="" className="md:w-full hidden md:block" />
      </div>
      <div className="lg:w-[70px] sm:w-[30px] absolute top-40 left-10">
        <img src={line2} alt="" className="md:w-full hidden md:block" />
      </div>
      <motion.div
        className="px-10 md:px-3 md:my-[90px] my-[30px]  max-w-full"
        initial={{
          x: 500,
        }}
        animate={{
          x: 0,
        }}
        transition={{
          duration: 0.5,
        }}
      >
        <img
          src={image1}
          alt=""
          className="w-full max-h-[80px] mt-6 md:max-h-[360px] md:max-w-full"
        />
      </motion.div>
    </div>
  );
};

export default Banner;
