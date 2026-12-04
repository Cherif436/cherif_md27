import React from "react";
import { cacheLife } from 'next/cache'
 
async function getCurrentYear() {
  'use cache'
  cacheLife('max')
  return new Date().getFullYear()
}

const Footer = () => {
  return (
    <div className=" h-10 text-center w-full py-3">
      <p className=" text-sm text-gray-500 dark:text-white ">
        &copy; Copyright {getCurrentYear()} cherif MERZOUD.
      </p>
    </div>
  );
};

export default Footer;