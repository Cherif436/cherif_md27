"use client";

import Image from "next/image";
import React from "react";
import contact from "../../public/contactus.jpg";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";
import Link from "next/link";
import toast from "react-hot-toast";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "../submit-btn";
import pc from "../../public/pc.jpg";

const Contact = () => {

  return (
    <motion.div
      className="container-fluid min-h-screen max-h-auto md:ml-[2rem] px w-screen flex justify-center relative overflow-auto items-center"
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
    >
      <div className="about-bg absolute w-full h-full top-0  left-0 z-[-1]">
        <Image
          src={pc}
          className="w-full z-[-1] lg:opacity-10 opacity-10  h-full object-cover"
          alt="about-bg"
        />
      </div>
      <div className="row flex justify-center dark:bg-transparent dark:bg-opacity-50 w-full h-full p-5 items-center">
        <div className="col flex justify-center flex-col items-center w-full h-full">
          <div className="contact w-[85vw] h-[85vh] md:w-[85vw] md:h-[50vh] lg:w-[60vw] lg:h-[60vh] flex flex-col md:flex-row lg:flex-row">
            <div className="part1 w-[100%] bg-blue-100 rounded-tl-xl  lg:rounded-tl-xl rounded-tr-xl md:rounded-tr-none lg:rounded-tr-none md:rounded-tl-xl md:rounded-bl-xl dark:bg-gray-900 dark:bg-opacity-80 z-0 h-[100%] flex justify-center items-center relative">
              <Image
                src={contact}
                alt="contact"
                className="w-[190px] h-[150px] lg:w-[270px] lg:opacity-20 opacity-20 lg:h-[250px] rounded-xl mt-5 z-10 absolute md:w-[220px]"
              />
              <div className="z-20 absolute top-[10%] flex items-center justify-start flex-col w-full">
              </div>
            </div>
            <div className="part2 w-[100%] h-[100%] relative flex flex-col rounded-bl-xl lg:rounded-bl-none md:rounded-bl-none rounded-br-xl md:rounded-tr-xl lg:rounded-tr-xl md:rounded-br-xl lg:rounded-br-xl justify-between bg-blue-200/25 dark:bg-gray-900 dark:bg-opacity-80 lg:p-10 md:p-7 p-5">
              <span className="absolute w-5 h-5 rounded-full bg-blue-900"></span>
              <motion.h1
                animate={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="text-right text-[25px] lg:text-[40px] leading-10 md:text-[40px] text-blue-500/30 font-bold font-serif italic"
              >
                Contact Me
              </motion.h1>
              <form action={async (formData) => {
                  const { data, error } = await sendEmail(formData);

                    if (error) {
                      toast.error(error);
                      return;
                    }
                    
                    setTimeout(() => {
                      alert("E-mail envoyé avec succès!");
                    }, 2000)
                    
                  }}>
                <motion.input
                  name="senderName"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                  type="text"
                  className="focus:border-b-2 focus:outline-none bg-transparent text-sm border-blue-900 text-blue-600 border-b-2 py-2 placeholder:text-blue-900 w-full"
                  placeholder="Last name"
                />
                <motion.input
                  name="senderPrenom"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                  type="text"
                  className=" focus:border-b-2 focus:outline-none bg-transparent text-sm border-blue-900 text-blue-600  border-b-2 py-2 placeholder:text-blue-900 w-full"
                  placeholder="First name"
                />
                <motion.input
                  animate={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                  type="email"
                  name="senderEmail"
                  className=" focus:border-b-2 focus:outline-none bg-transparent text-sm border-blue-900 text-blue-600  border-b-2 py-2 placeholder:text-blue-900 w-full"
                  placeholder="Your Email"
                />
                <motion.input
                  name="senderSubject"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                  type="text"
                  className=" focus:border-b-2 focus:outline-none  bg-transparent text-sm border-blue-900 border-b-2 py-2 placeholder:text-blue-900 text-blue-600 w-full"
                  placeholder="Subject"
                />
                <motion.input
                  name="message"
                  animate={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                  type="text"
                  className="focus:border-b-2 focus:outline-none bg-transparent text-sm border-blue-900 border-b-2 py-2 placeholder:text-blue-900 text-blue-600 w-full"
                  placeholder="Your message here"
                />
                <motion.button
                  animate={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                  type="submit"
                  className="bg-white text-blue-900 mb-5 font-bold px-2 lg:px-4 lg:py-2 py-1 hover:bg-blue-900 hover:text-white transition-all duration-100 delay-75 mt-5"
                >
                  <SubmitBtn /> 
                </motion.button>
              </form>

              <div className="icons">
                <ul className="flex justify-center gap-3">                 
                  <motion.li
                    animate={{ opacity: 1, y: 0 }}
                    initial={{ opacity: 0, y: 20 }}
                    transition={{ delay: 0.2, duration: 0.7 }}
                    className="group"
                  >
                    <Link
                      target="blank"
                      href="https://www.linkedin.com/in/cherif-merzoud-79534286"
                    >
                      <FaLinkedinIn className="text-blue-900 text-lg group-hover:text-blue-800 scale-100 group-hover:scale-125 transition-all duration-100 delay-100" />
                    </Link>
                  </motion.li>
                  
                  <motion.li
                    animate={{ opacity: 1, y: 0 }}
                    initial={{ opacity: 0, y: 20 }}
                    transition={{ delay: 0.6, duration: 0.7 }}
                    className="group"
                  >
                    <Link
                      target="blank"
                      href="https://github.com/Cherif436"
                    >
                      <FaGithub className="text-blue-900 text-lg group-hover:text-black scale-100 group-hover:scale-125 transition-all duration-100 delay-100" />
                    </Link>
                  </motion.li>
                  
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
