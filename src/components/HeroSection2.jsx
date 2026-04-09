import React from "react";
import heroimage from "../assets/hero1.png";
import arrow from "../assets/arrow.webp";
import vector from "../assets/class.png";
import triangle from "../assets/Polygon_1.png";
import { motion } from "motion/react";

const HeroSection2 = () => {
  return (
    <div className="mt-[100px] w-full flex relative md:flex-row flex-col-reverse">
      <div className="md:max-w-[50%] w-full  flex justify-center lg:items-center items-center">
        <div className="md:max-w-[65%] max-w-[65%] mt-6 flex items-center justify-center">
          <motion.img
            src={heroimage}
            alt=""
            className="w-full"
            initial={{
              x: -300,
            }}
            animate={{
              x: 0,
            }}
            transition={{
              duration: 1,
            }}
          />
        </div>
      </div>
      <div className="md:w-[50%] w-full p-5 flex items-center justify-center">
        <div className="flex flex-col gap-5 items-start justify-center">
          <div className="">
            <motion.h1
              className="md:text-4xl"
              initial={{
                x: 300,
                opacity:0.1
              }}
              animate={{
                x: 0,
                opacity:0.9
              }}
              transition={{
                duration: 1,
              }}
            >
              <span className="bg-green-200 rounded-full inline-block px-2">
                See
              </span>{" "}
              how we can <br />
              help you progress
            </motion.h1>
          </div>
          <div className="">
            <motion.p className="text-xs leading-6"
             initial={{
                  x: 300,
                  opacity:0.1
                }}
                animate={{
                  x: 0,
                  opacity:0.9
                }}
                transition={{
                  duration: 1,
                }}>
              We add a layer of fearless insights and action that allows change
              <br />
              makers to accelerate their progress in areas such as brand, design
              <br />
              digital, comms and social research.
            </motion.p>
          </div>
          <motion.div className="text-xs"
           initial={{
                  x: 300,
                  opacity:0.1
                }}
                animate={{
                  x: 0,
                  opacity:1
                }}
                transition={{
                  duration: 1,
                }}>
            <span className="inline-block hover:translate-x-[30px] transition-all"  >
              Read More{" "}
              <img
                src={arrow}
                className="inline-block transform rotate-180 w-[100px] mx-1"
              />
            </span>
          </motion.div>
          <div className="absolute right-0 w-[1200px] -top-50 -z-10">
            <img src={vector} alt="" />
          </div>
          <div className="absolute left-10 top-3 w-[200px] -z-10 lg:block hidden">
            <img src={triangle} alt="" />
          </div>

          <div className="absolute left-80 w-[150px] top-70 lg:block hidden">
            <img src={triangle} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection2;
