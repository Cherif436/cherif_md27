import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact, FaNodeJs, FaPhp } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import { SiNextdotjs, SiMysql, SiMongodb, SiTypescript, SiTailwindcss, SiExpress } from 'react-icons/si'
import { BsFillBootstrapFill } from 'react-icons/bs';
import emploi from "@/public/emploi.png";
import blog from "@/public/blog.png";
import blog2 from "@/public/blog2.png";
import ecomnextjs from "@/public/ecommnextjs.png";
import ecom from "@/public/ecom.png";
import socialN from "@/public/socialN.png";
import blood from "@/public/blood.png";
import rent from "@/public/louer.png";
import construct from "@/public/construct.png";
import portfolio from "@/public/portfolio.png";

export const formation = [
  {
    title: "Web developer",
    location: "Paul Hankar Institute, Brussels",
    description:
      "Learning the main web languages HTML, CSS, Javascript and PHP) with CMS (Wordpress), in order to create, design, and develop dynamic applications and websites.",
    icon: React.createElement(LuGraduationCap),
    date: "2017 - 2020",
  },
  {
    title: "Computer maintenance",
    location: "EPFC, Brussels",
    description:
      "",
    icon: React.createElement(LuGraduationCap),
    date: "2015 - 2016",
  },
  {
    title: "Management of commercial units",
    location: "Pigier, Tizi Ouzou",
    description:
      "",
    icon: React.createElement(LuGraduationCap),
    date: "2008 - 2010",
  },
  {
    title: "Bachelor in International Trade",
    location: "Sigma, Tizi Ouzou",
    description:
      "",
    icon: React.createElement(LuGraduationCap),
    date: "2005 - 2008",
  },
] as const;

export const experiencesData = [
  {
    title: "Freelance developer",
    location: "Partena, Bruxelles",
    description:
      "En charge de projets web, analyse des besoins, la conception du site, la phase de développement, les tests et la mise en production, le support technique et la veille technologique.",
    icon: React.createElement(CgWorkAlt),
    date: "Juin 2022 - présent",
  },
  {
    title: "Front-end web developer",
    location: "SARL Palmeraie, Paris",
    description:
      "Redesign of a website, development on the front side html - css - javascript and on the back side php - MySQL.",
    icon: React.createElement(CgWorkAlt),
    date: "November 2019 - May 2020",
  },
] as const;

export const projectsData = [
  {
    title: "Blog",
    description:
      "Blog publication d'articles actualité, divertissement, voyage, bien-être, sport et lifestyle. Développé en MERN stack",
    tags: [React.createElement(FaReact), React.createElement(SiTypescript), React.createElement(FaNodeJs), React.createElement(SiMongodb), React.createElement(SiExpress), React.createElement(BsFillBootstrapFill)],
    url:"https://github.com/Cherif436",
    imageUrl: blog2,
  },
  {
    title: "E-commerce",
    description:
      "Développement d'un site d'e-commerce vente de vêtements.",
    tags: [React.createElement(SiNextdotjs), React.createElement(FaNodeJs), React.createElement(SiExpress), React.createElement(SiMongodb), React.createElement(SiTailwindcss)],
    url:"https://github.com/Cherif436/projet_ecommerce_nextjs",
    imageUrl: ecomnextjs,
  },
  {
    title: "Réseau social",
    description:
      "Réalisation d'un réseau social personnel développé en MERN stack.",
    tags: [React.createElement(FaReact), React.createElement(SiTypescript), React.createElement(FaNodeJs), React.createElement(SiMongodb), React.createElement(SiExpress)],
    url:"https://github.com/Cherif436",
    imageUrl: socialN,
  },
  {
    title: "Application web",
    description:
      "L'application vise à fournir une expérience utilisateur transparente et une gestion des stocks de sang pour les banques de sang et les donneurs.",
    tags: [React.createElement(FaReact), React.createElement(FaNodeJs), React.createElement(SiMongodb), React.createElement(SiExpress)],
    url:"https://github.com/Cherif436",
    imageUrl: blood,
  },
  {
    title: "Portail emploi",
    description:
      "Réalisation d'un site plateforme de recrutement (projet épreuve intégrée).",
    tags: [React.createElement(FaPhp), React.createElement(SiMysql), React.createElement(BsFillBootstrapFill)],
    url:"https://github.com/Cherif436",
    imageUrl: emploi,
  },
  {
    title: "E-commerce",
    description:
      "Développement d'un site d'e-commerce d'appareils électroniques.",
    tags: [React.createElement(FaReact), React.createElement(FaNodeJs), React.createElement(SiMongodb), React.createElement(SiExpress)],
    url:"https://github.com/Cherif436",
    imageUrl: ecom,
  },
  {
    title: "Blog",
    description:
      "Réalisation d'un blog à publier des articles personnels à l'aide de react, node, express et mongo.",
    tags: [React.createElement(FaReact), React.createElement(FaNodeJs), React.createElement(SiMongodb), React.createElement(SiExpress)],
    url:"https://github.com/Cherif436",
    imageUrl: blog,
  },
  {
    title: "Site vitrine",
    description:
      "Création d'un site responsive pour une entreprise de construction",
    tags: [React.createElement(SiNextdotjs), React.createElement(SiTailwindcss)],
    url:"https://github.com/Cherif436",
    imageUrl: construct,
  },
  {
    title: "Application web",
    description:
      "Réalisation d'un site pour une agence de location de voiture.",
    tags: [React.createElement(FaReact), React.createElement(FaNodeJs), React.createElement(SiMongodb), React.createElement(SiExpress)],
    url:"https://github.com/Cherif436",
    imageUrl: rent,
  },
  {
    title: "Portfolio",
    description:
      "Portfolio version 1",
    tags: [React.createElement(SiNextdotjs), React.createElement(SiTypescript), React.createElement(SiTailwindcss)],
    url:"https://cherif.vercel.app/",
    imageUrl: portfolio,
  },
] as const;