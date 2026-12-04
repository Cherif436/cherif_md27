"use client";
import React, { useEffect, useState } from "react";
import blog from "@/public/blog.png";
import blog2 from "@/public/blog2.png";
import ecomnextjs from "@/public/ecommnextjs.png";
import ecom from "@/public/ecom.png";
import socialN from "@/public/socialN.png";
import blood from "@/public/blood.png";
import rent from "@/public/louer.png";
import construct from "@/public/construct.png";
import portfolio from "@/public/portfolio.png";
import portfolio21 from "@/public/portfolio21.png";
import portfolio23 from "@/public/portfolio23.png";
import lms from "@/public/lms.png";
import pc from "../../public/pc.jpg";
import Image from "next/image";
import { usePathname } from "next/navigation";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { it } from "node:test";
const Portfolio = () => {
  const [selectedType, setSelectedType] = useState("all");

  const [isFixed, setIsfixed] = useState(false);
  const pathname = usePathname();
  console.log(pathname);
  const handleFixed = () => {
    if (pathname == "/protfolio") {
      if (window.scrollY > 100) {
        setIsfixed(true);
      } else {
        setIsfixed(false);
      }
    }
  };
  useEffect(() => {
    window.addEventListener("scroll", handleFixed);
    return () => removeEventListener("scroll", handleFixed);
  }, []);
  const Projects = [
    {
      id: 1,
      name: "Blog",
      live: "",
      github: "https://github.com/Cherif436/mernblog",
      shortdis:
        "Realization of a blog to publish personal articles using react, node, express and mongo.",
      preview: blog,
      tools: ["MongoDB", "Expressjs", "React", "Nodejs"],
      type: "blog",
    },
    {
      id: 2,
      name: "Social network",
      live: "",
      github: "https://github.com/Cherif436/mern-socialnet",
      shortdis: "Realization of a personal social network developed in MERN stack.",
      preview: socialN,
      tools: ["MongoDB", "Expressjs", "React", "Nodejs", "Redux"],
      type: "social",
    },
    {
      id: 3,
      name: "E-commerce",
      live: "",
      github: "https://github.com/Cherif436/projet_ecommerce_nextjs",
      shortdis: "It's an admin dashboard",
      preview: ecomnextjs,
      tools: ["Nextjs", "MongoDB", "Expressjs", "Nodejs", "Tailwind"],
      type: "e-commerce",
    },
    {
      id: 4,
      name: "E-commerce",
      live: "",
      github: "https://github.com/Cherif436/ecommercenexts",
      shortdis: "It's an admin dashboard for E-commerce website",
      preview: ecom,
      tools: ["MongoDB", "Expressjs", "React", "Nodejs", "Tailwind"],
      type: "e-commerce",
    },
    {
      id: 5,
      name: "Portfolio",
      live: "https://cherif.vercel.app/",
      github: "https://github.com/Cherif436/nextjs-portfolio",
      shortdis: "This is protFolio",
      preview: portfolio,
      tools: ["NextJs", "Typescript", "Tailwind"],
      type: "portfolio",
    },
    {
      id: 6,
      name: "Portfolio",
      live: "https://cherif24.vercel.app/",
      github: "https://github.com/Cherif436/cherif24",
      shortdis: "This is protFolio",
      preview: portfolio21,
      tools: ["NextJs", "Typescript", "Tailwind"],
      type: "portfolio",
    },
    {
      id: 7,
      name: "Web application",
      live: "",
      github: "https://github.com/Cherif436",
      shortdis: "Realization of a site for a car rental agency.",
      preview: rent,
      tools: ["MongoDB", "Expressjs", "React", "Nodejs"],
      type: "e-commerce",
    },
    {
      id: 8,
      name: "Blog",
      live: "",
      github: "https://github.com/Cherif436/mern",
      shortdis: "Blog publication of news articles, entertainment, travel, well-being, sport and lifestyle. Developed in MERN stack",
      preview: blog2,
      tools: ["MongoDB", "Expressjs", "React", "Nodejs", "Typescript", "Bootsrap"],
      type: "blog",
    },
    {
      id: 9,
      name: "Personal website",
      live: "",
      github: "https://github.com/Cherif436/cataline",
      shortdis: "Creation of a responsive website for a construction company",
      preview: construct,
      tools: ["Nextjs", "Tailwind"],
      type: "project",
    },
    {
      id: 10,
      name: "Library management system",
      live: "",
      github: "https://github.com/Cherif436/library_management_system",
      shortdis: "Project MERN Stack library management system",
      preview: lms,
      tools: ["MongoDB", "Expressjs", "React", "Nodejs", "Tailwind"],
      type: "lms",
    },
    {
      id: 11,
      name: "Portfolio",
      live: "https://github.com/Cherif436/cherif23",
      github: "https://github.com/Cherif436/cherif24",
      shortdis: "This is protFolio",
      preview: portfolio23,
      tools: ["NextJs", "Typescript", "Tailwind"],
      type: "portfolio",
    },
    {
      id: 12,
      name: "Web application",
      live: "",
      github: "https://github.com/Cherif436",
      shortdis: "The app aims to provide a seamless user experience and blood inventory management for blood banks and donors.",
      preview: blood,
      tools: ["MongoDB", "Expressjs", "React", "Nodejs", "Tailwind"],
      type: "project",
    },
  ];

  const [articleNum, setArticleNum] = useState(6);
  const [portfolios, setPortfolios] = useState(Projects);

  const loadMoreHandler = () => {
    setArticleNum(prev => prev + 3);
  }

  return (
    <motion.div
      className="container-fluid overflow-auto h-auto w-screen flex justify-center relative items-center min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="about-bg absolute w-full h-full top-0  left-0 z-[-1]">
        <Image
          src={pc}
          className="w-full z-[-1] lg:opacity-10 opacity-10  h-full object-cover"
          alt="about-bg"
        />
      </div>
      
      <div className="row flex justify-center bg-white dark:bg-black dark:bg-opacity-20 bg-opacity-[80%] w-full h-full p-5 items-center ">
        <div className="col  lg:w-[70vw] md:w-[80vw] h-full flex items-center justify-center flex-col">
          <motion.h1
            className="text-3xl uppercase font-extrabold text-blue-900 mt-2"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            All <span className="text-blue-900">projects</span>
          </motion.h1>
          <motion.div
            className={`menu w-full py-2  flex justify-center z-20 items-center ${
              isFixed
                ? "top-0 fixed bg-white dark:bg-gray-900 mt-0 px-2"
                : "mt-10"
            }`}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <ul className="flex gap-2 flex-wrap justify-center">
              <li>
                <button
                  onClick={() => setSelectedType("all")}
                  className="bg-blue-900 group hover:bg-blue-500 transition-all duration-100 font-bold hover:text-white text-gray-100 px-2 py-1"
                >
                  All
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedType("portfolio")}
                  className="bg-cyan-500 group hover:bg-blue-500 transition-all duration-100 font-bold hover:text-white text-gray-100 px-2 py-1"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedType("e-commerce")}
                  className="bg-sky-500 group hover:bg-blue-500 transition-all duration-100 font-bold hover:text-white text-gray-100 px-2 py-1"
                >
                  E-Commerce
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedType("social")}
                  className="bg-indigo-500 group hover:bg-blue-500 transition-all duration-100 font-bold hover:text-white text-gray-100 px-2 py-1"
                >
                  Social
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedType("blog")}
                  className="bg-teal-500 group hover:bg-blue-500 transition-all duration-100 font-bold hover:text-white text-gray-100 px-2 py-1"
                >
                  Blog
                </button>
              </li>
            </ul>
          </motion.div>
          <motion.div
            className="projects flex justify-center gap-5 flex-wrap items-center mt-10 border-t-2 pt-5 overflow-auto no-scrollbar min-w-[100%] md:overflow-hidden lg:overflow-hidden border-t-blue-500"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {[...Projects].slice(0, articleNum).map((item, index) => {
              if (selectedType === "all" || item.type === selectedType) {
                return (
                  <motion.div
                    key={index}
                    className="project shrink-0 w-[100%] min-w-[30%] z-[10] lg:w-[23%] md:w-[30%] group h-[25rem] relative lg:h-[20rem]  overflow-hidden"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    layout
                  >
                    <div className=" p-1 dark:bg-gray-200 bg-gray-100 w-full h-full">
                      <div className=" overflow-hidden w-full h-full flex items-start">
                        <Image
                          className="w-full h-full object-cover"
                          src={item.preview}
                          alt="project"
                        />
                      </div>
                      <div className="absolute opacity-0 group-hover:opacity-100 transition-all duration-100 delay-75 top-0 left-0 p-2 overflow-hidden bg-blue-500/80 w-full flex flex-col items-center justify-center h-full ">
                        <h1 className="text-white text-xl font-bold">
                          {item.name}
                        </h1>
                        <p className=" text-sm text-white my-2 text-center">
                          {item.shortdis}
                        </p>
                        <div className="flex  justify-center gap-2 flex-wrap">
                          {item.tools.map((item, index) => {
                            return (
                              <button
                                className="text-white text-xs bg-blue-400 px-2 pxy-1"
                                key={index}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>

                        <div className="button flex gap-2 mt-5">
                          <Link
                            target="blank"
                            href={`${item.live}`}
                            className="bg-white text-blue-900 px-2 flex gap-2 justify-center items-center py-1"
                          >
                            <FaExternalLinkAlt /> Live
                          </Link>
                          <Link
                            target="blank"
                            href={`${item.github}`}
                            className="bg-white text-blue-900 px-2 flex gap-2 justify-center items-center py-1"
                          >
                            <FaGithub />
                            Github
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              }
              return null;
            })}
            {
              articleNum < portfolios.length && Projects.length > 4 && (
                <button className="px-6 py-3 mb-1 mr-1 text-sm font-bold text-white uppercase transition-all duration-150 ease-linear rounded-full shadow outline-none bg-sky-800 group hover:bg-sky-950 dark:bg-gray-900 bg-gradient-to-r active:bg-sky-900 hover:shadow-lg focus:outline-none" type="button" onClick={loadMoreHandler}><em className='animate-pulse'>Load more</em></button>
              )
            }
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Portfolio;