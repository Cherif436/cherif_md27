"use client";

import React from 'react'
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { useTheme } from '@/context/theme-context';
import { formation } from '@/lib/data';

export default function Stage() {
  const { theme } = useTheme();

  return (
    <section className="mt-20 max-w-full leading-8 scroll-mt-28 ml-[3rem] mr-[3rem] md:ml-[5rem] md:ml-[1rem] lg:ml-[13rem] md:mr-[5rem] sm:mr-[1rem] lg:mr-[13rem]">
      <div className='col flex justify-center flex-col items-center sm:w-full w-full h-full'>
        <h1 className='text-3xl uppercase font-extrabold text-blue-900 mt-2'>Education</h1>
        <VerticalTimeline lineColor="">
          {formation.map((item, index) => (
            <React.Fragment key={index}>
              <VerticalTimelineElement
                contentStyle={{
                  background:
                    theme === "light" ? "rgb(255 255 255)" : "rgba(255, 255, 255, 0.05)",
                  boxShadow: "none",
                  border: "1px solid rgba(0, 0, 0, 0.15)",
                  textAlign: "left",
                  padding: "1rem 1.5rem",
                }}
                contentArrowStyle={{
                  borderRight:
                    theme === "light"
                      ? "0.4rem solid #9ca3af"
                      : "0.4rem solid rgba(255, 255, 255, 0.15)",
                }}
                date={item.date}
                icon={item.icon}
                iconStyle={{
                  background: theme === "light" ? "white" : "rgba(255, 255, 255, 0.15)",
                  fontSize: "1.5rem",
                }}
              >
                <h3 className="font-semibold capitalize">{item.title}</h3>
                <p className="font-normal !mt-0">{item.location}</p>
                <p className="!mt-1 !font-normal text-gray-700 dark:text-white/75">
                  {item.description}
                </p>
              </VerticalTimelineElement>
            </React.Fragment>
          ))}
        </VerticalTimeline>
      </div>
    </section>
  )
}
