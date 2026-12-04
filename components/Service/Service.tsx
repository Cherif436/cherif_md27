"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaDatabase,
  FaLaptop,
  FaReact,
  FaServer,
} from "react-icons/fa";
import Image from "next/image";
import pc from "../../public/pc.jpg";
const Services = () => {
  return (
    <motion.div
      className="container-fluid min-h-screen max-h-auto md:ml-[2rem] px w-screen flex justify-center relative overflow-auto   items-center"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.8 }}
    >
      <div className="about-bg absolute w-full h-full top-0  left-0 z-[-1]">
        <Image
          src={pc}
          className="w-full z-[-1] lg:opacity-5 opacity-5  h-full object-cover"
          alt="about-bg"
        />
      </div>
      <div className="row flex justify-center dark:bg-transparent dark:bg-opacity-50 w-full h-full p-5 items-center ">
        <div className="col flex justify-center flex-col items-center w-full h-full">
          <p className="text-blue-900 dark:text-blue-900 text-sm md:text-[16px] lg:text-lg">
            What i will do for you
          </p>
          <h1 className="text-[36px] font-extrabold text-blue-800 mb-10 lg:text-[42px] uppercase md:text-[40px] md:text-3xl">
            My <span className="text-blue-800">Services</span>
          </h1>
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="services  flex flex-col justify-center items-center lg:flex-row gap-5 md:flex-row flex-wrap"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="service rounded-xl lg:px-7 lg:py-7 md:px-5 md:py-5 p-5 w-[95%] lg:w-[28%] md:w-[43%] h-auto bg-blue-100 bg-opacity-50 dark:bg-gray-900 min-h-[20rem] justify-center flex lg:max-w-[20%] lg:min-w-[20%] flex-col items-center"
            >
              <FaLaptop className="text-[40px] text-teal-500" />
              <h4 className="text-md md:text-xl text-center lg:text-xl font-bold my-5 text-teal-700 dark:text-teal-500">
                Web Development
              </h4>
              <p className="text-sm text-blue-900 dark:text-blue-100 text-justify">
                End-to-end creation of modern, scalable, and high-performance web applications. From initial concept to deployment, I build custom, secure digital solutions tailored to your business goals.
              </p>
            </motion.div>

            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="service  rounded-xl lg:px-7 lg:py-7 md:px-5 md:py-5 p-5 w-[95%] lg:w-[28%] md:w-[43%] h-auto bg-blue-100 bg-opacity-50 dark:bg-gray-900 min-h-[20rem] justify-center flex lg:max-w-[20%] lg:min-w-[20%] flex-col items-center"
            >
              <FaDatabase className="text-[40px] text-cyan-500" />
              <h4 className="text-md md:text-xl text-center lg:text-xl font-bold my-5 text-cyan-700 dark:text-cyan-500">
                Database Management
              </h4>
              <p className="text-sm text-blue-900 dark:text-green-100 text-justify">
                Designing, structuring, and optimizing relational and NoSQL databases. I focus on data integrity, security, and fast query performance to keep your application running at peak efficiency.
              </p>
            </motion.div>

            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="service rounded-xl lg:px-7 lg:py-7 md:px-5 md:py-5 p-5 w-[95%] lg:w-[28%] md:w-[43%] h-auto bg-blue-100 bg-opacity-50 dark:bg-gray-900 min-h-[20rem] justify-center flex lg:max-w-[20%] lg:min-w-[20%] flex-col items-center"
            >
              <FaReact className="text-[40px] text-blue-500" />
              <h4 className="text-md md:text-xl text-center lg:text-xl font-bold my-5 text-blue-700 dark:text-blue-500">
                Front-End Development
              </h4>
              <p className="text-sm text-blue-900 dark:text-green-100 text-justify">
                Building responsive, intuitive, and visually engaging user interfaces. I turn designs into fast, accessible, and seamless experiences across all devices using modern web frameworks.
              </p>
            </motion.div>

            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="service rounded-xl lg:px-7 lg:py-7 md:px-5 md:py-5 p-5 w-[95%] lg:w-[28%] md:w-[43%] h-auto bg-blue-100 bg-opacity-50 dark:bg-gray-900 min-h-[20rem] justify-center flex lg:max-w-[20%] lg:min-w-[20%] flex-col items-center"
            >
              <FaServer className="text-[40px] text-indigo-500" />
              <h4 className="text-md md:text-xl text-center lg:text-xl font-bold my-5 text-indigo-700 dark:text-indigo-500">
                Back-End Development
              </h4>
              <p className="text-sm text-blue-900 dark:text-green-100 text-justify">
                Architecting robust server-side logic, APIs, and secure authentication systems. I ensure your application runs reliably, handles traffic smoothly, and processes data efficiently.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Services;