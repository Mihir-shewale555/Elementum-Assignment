import React from "react";
import arrow from "../assets/arrow.webp";
import image348 from "../assets/image_348.png";
import polygon from "../assets/Polygon_3.png";
import { motion } from "motion/react";

const HeroSection = () => {
  return (
    <div className="max-w-full max-h-[400px] md:mt-[200px] mt-[50px] md:flex md:justify-center md:items-center md:flex-row flex-col items-center justify-center mt-[100px] relative p-3">
      <div className="md:max-w-[50%] max-w-full flex flex-col gap-4 max-h-[200px] justify-center items-start p-4">
        <motion.div
          className="md:text-4xl text-xl "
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
            Tomorrow should <br /> be better than{" "}
            <span className="bg-green-200 rounded-full px-2 inline-block">
              today
            </span>
          </h1>
        </motion.div>
        <div>
          <motion.p
            className="md:text-xs md:leading-6 text-[10px] text-justify"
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
            we are a team strategists, design, communications , researches.
            <br />
            Together , we belive that progress happens when you refuse
            <br /> to play things safe
          </motion.p>
        </div>
        <motion.div className="text-xs"
         initial={{
          x:-300
        }}
        animate={{
          x:0
        }}
        transition={{
          duration:1
        }}>
          <span className="inline-block hover:translate-x-[30px] transition-all cursor-pointer">
            Read More{" "}
            <img
              src={arrow}
              className="inline-block transform rotate-180 w-[100px] mx-1"
            />
          </span>
        </motion.div>
      </div>
      <div className="md:w-[50%] w-full flex justify-center items-center">
        <div className="max-w-[65%] mt-5 z-10">
          <motion.img src={image348} alt="" className="w-full z-10"
           initial={{
          x:300
        }}
        animate={{
          x:0
        }}
        transition={{
          duration:1
        }} />
        </div>
      </div>
      <div className="absolute right-60 top-10 md:flex hidden">
        <img src={polygon} alt="" className="w-40" />
      </div>
    </div>
  );
};

export default HeroSection;
