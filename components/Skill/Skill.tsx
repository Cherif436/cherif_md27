"use client";
import Image from "next/image";
import React from "react";
import pc from "../../public/pc.jpg";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaCss3Alt,
  FaJsSquare,
  FaGitSquare,
  FaFontAwesomeFlag,
} from "react-icons/fa";
import {
  SiMongodb,
  SiRedux,
  SiExpress,
  SiNextdotjs
} from "react-icons/si";
import { HiOutlineSparkles } from "react-icons/hi";

const Experience = () => {
  const skillVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div className="container-fluid min-h-screen max-h-auto md:ml-[2rem] px w-screen flex justify-center relative overflow-auto items-center" variants={skillVariants}>
      <div className="about-bg absolute w-full h-full top-0  left-0 z-[-1]">
        <Image
          src={pc}
          className="w-full z-[-1] lg:opacity-10 opacity-10 h-full"
          alt="about-bg"
        />
      </div>
      <div className="row flex justify-center dark:bg-transparent dark:bg-opacity-50  w-full h-full p-5 items-center">
        <div className="col flex justify-center flex-col items-center w-full h-full">
          <motion.h1 className="text-3xl uppercase font-extrabold text-blue-900 mt-2">
            Professional <span className="text-blue-900">Skills</span>
          </motion.h1>

          <motion.div className="w-full h-full">
            <motion.div className="skills flex gap-5 flex-wrap justify-center lg:px-24 md:px-5 p-5 dark:text-gray-100">
              {/* CSS3 */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="skill flex flex-col items-center gap-2 w-[90%] md:w-[20%] lg:w-[10%] h-[150px] justify-center bg-gradient-to-b from-cyan-400 to-cyan-500 text-white dark:bg-gradient-to-b dark:from-cyan-800 dark:to-cyan-900 dark:text-cyan-100 hover:from-cyan-500 hover:to-cyan-600 dark:hover:from-cyan-900 dark:hover:to-cyan-800"
              >
                <FaCss3Alt size={48} />
                CSS3
              </motion.div>

              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="skill flex flex-col items-center gap-2  w-[90%] md:w-[20%] lg:w-[10%] h-[150px] justify-center bg-gradient-to-b from-sky-400 to-sky-500 text-white dark:bg-gradient-to-b dark:from-sky-800 dark:to-sky-900 dark:text-sky-100 hover:from-sky-500 hover:to-sky-600 dark:hover:from-sky-900 dark:hover:to-sky-800"
              >
                <HiOutlineSparkles size={48} /> {/* Use the Heroicon */}
                Tailwind CSS
              </motion.div>
              {/* Bootstrap */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="skill flex flex-col items-center gap-2  w-[90%] md:w-[20%] lg:w-[10%] h-[150px] justify-center bg-gradient-to-b from-purple-400 to-purple-500 text-white dark:bg-gradient-to-b dark:from-purple-800 dark:to-purple-900 dark:text-gray-100 hover:from-purple-500 hover:to-purple-600 dark:hover:from-purple-900 dark:hover:to-purple-800"
              >
                <FaFontAwesomeFlag size={48} /> {/* Use the FontAwesome icon */}
                Bootstrap
              </motion.div>

              {/* JavaScript */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="skill flex flex-col items-center gap-2  w-[90%] md:w-[20%] lg:w-[10%] h-[150px] justify-center bg-gradient-to-b from-yellow-400 to-yellow-500 text-white dark:bg-gradient-to-b dark:from-yellow-800 dark:to-yellow-900 dark:text-gray-100 hover:from-yellow-500 hover:to-yellow-600 dark:hover:from-yellow-900 dark:hover:to-yellow-800"
              >
                <FaJsSquare size={48} />
                JavaScript
              </motion.div>

              {/* React.js */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="skill flex flex-col items-center gap-2  w-[90%] md:w-[20%] lg:w-[10%] h-[150px] justify-center bg-gradient-to-b from-blue-400 to-blue-500 text-white dark:bg-gradient-to-b dark:from-blue-800 dark:to-blue-900 dark:text-gray-100 hover:from-blue-500 hover:to-blue-600 dark:hover:from-blue-900 dark:hover:to-blue-800"
              >
                <FaReact size={48} />
                React.js
              </motion.div>

              {/* next js */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="skill flex flex-col items-center gap-2  w-[90%] md:w-[20%] lg:w-[10%] h-[150px] justify-center bg-gradient-to-b from-slate-400 to-slate-500 text-white dark:bg-gradient-to-b dark:from-slate-800 dark:to-gray-900 dark:text-slate-100 hover:from-slate-500 hover:to-slate-600 dark:hover:from-slate-900 dark:hover:to-slate-800"
              >
                <SiNextdotjs size={48} />
                Next.js
              </motion.div>

              {/* Redux */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="skill flex flex-col items-center gap-2  w-[90%] md:w-[20%] lg:w-[10%] h-[150px] justify-center bg-gradient-to-b from-indigo-400 to-indigo-500 text-white dark:bg-gradient-to-b dark:from-indigo-800 dark:to-indigo-900 dark:text-gray-100 hover:from-indigo-500 hover:to-indigo-600 dark:hover:from-indigo-900 dark:hover:to-indigo-800"
              >
                <SiRedux size={48} />
                Redux
              </motion.div>

              {/* Node.js */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="skill flex flex-col items-center gap-2  w-[90%] md:w-[20%] lg:w-[10%] h-[150px] justify-center bg-gradient-to-b from-lime-400 to-lime-500 text-white dark:bg-gradient-to-b dark:from-lime-800 dark:to-lime-900 dark:text-gray-100 hover:from-lime-500 hover:to-lime-600 dark:hover:from-lime-900 dark:hover:to-lime-800"
              >
                <FaNodeJs size={48} />
                Node.js
              </motion.div>

              {/* Express */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="skill flex flex-col items-center gap-2  w-[90%] md:w-[20%] lg:w-[10%] h-[150px] justify-center bg-gradient-to-b from-emerald-400 to-emerald-500 text-white dark:bg-gradient-to-b dark:from-emerald-800 dark:to-emerald-900 dark:text-emerald-100 hover:from-emerald-500 hover:to-emerald-600 dark:hover:from-emerald-900 dark:hover:to-emerald-800"
              >
                <SiExpress size={48} />
                Express
              </motion.div>

              {/* MongoDB */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="skill flex flex-col items-center gap-2  w-[90%] md:w-[20%] lg:w-[10%] h-[150px] justify-center bg-gradient-to-b from-green-400 to-green-500 text-white dark:bg-gradient-to-b dark:from-green-800 dark:to-green-900 dark:text-green-100 hover:from-green-500 hover:to-green-600 dark:hover:from-green-900 dark:hover:to-green-800"
              >
                <SiMongodb size={48} />
                MongoDB
              </motion.div>

              

              {/* Git */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="skill flex flex-col items-center gap-2  w-[90%] md:w-[20%] lg:w-[10%] h-[150px] justify-center bg-gradient-to-b from-red-400 to-red-500 text-white dark:bg-gradient-to-b dark:from-red-800 dark:to-red-900 dark:text-gray-100 hover:from-red-500 hover:to-red-600 dark:hover:from-red-900 dark:hover:to-red-800"
              >
                <FaGitSquare size={48} />
                Git
              </motion.div>
              
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default Experience
