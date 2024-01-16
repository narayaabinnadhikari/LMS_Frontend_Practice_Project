import React, { FC } from "react";
import Link from "next/link";
import Image from "next/image";
import { BiSearch } from "react-icons/bi";

type Props = {};

const Hero: FC<Props> = (props) => {
  return (
    <div className={`container mx-auto mt-8`}>
      <div className="grid grid-cols-1 1000px:grid-cols-2 md:gap-4">
        <div className="relative hidden 1100px:block  ml-20">
          <div className="absolute inset-0">
            <Image
              src={require("../../../public/ladyatadesk.png")}
              alt=""
              className="w-[500px] h-[500px] object-cover rounded-full"
            />
          </div>
        </div>
        <div className="p-4 sm:flex sm:flex-col flex flex-col">
          <h1 className="text-3xl 1000px:text-5xl font-bold m-4 text-black dark:text-white w-[60%]">
            Improve Your Online Learning Experience Instantly
          </h1>
          <br />
          <p className="dark:text-gray-100 text-[#000000b3] w-[60%] m-4">
            We have 40k+ Online courses & 23000+ Online registered student. Find
            your desired Courses from them.
          </p>
          <br />
          <div className="flex m-4 w-[60%]">
            <input
              type="text"
              placeholder="Search Courses..."
              className=" w-full dark:bg-slate-200 dark:text-black bg-gray-500 text-white text-lg px-4 py-2 border rounded-md relative"
            />
            <span className="relative right-8 top-2">
              <BiSearch
                className="text-white text-lg dark:text-black"
                size={28}
              />
            </span>
          </div>
          <br />
          <div className="flex items-center w-[60%] m-4">
            <Image
              src={require("../../../public/fox1.png")}
              alt=""
              width={40}
              className="rounded-full"
            />
            <Image
              src={require("../../../public/profile2.png")}
              alt=""
              width={40}
              className="rounded-full ml-[-20px]"
            />
            <Image
              src={require("../../../public/profile1.png")}
              alt=""
              width={40}
              className="rounded-full  ml-[-20px]"
            />
            <p className="font-Josefin dark:text-white text-[#000000b3] 1000px:pl-3 text-[18px] font-[600]">
              500K+ People already trusted us.
              <br />
              <Link
                href="/courses"
                className="dark:text-[#46e356] text-[crimson]"
              >
                View Courses
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
