"use client";

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaInstagram, FaFacebook, FaTwitterSquare } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiLeetcode } from "react-icons/si";

function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-between py-8 lg:py-16">
      {/* Hero background */}
      <Image
        src="/hero.svg"
        alt="Hero Background"
        fill
        className="absolute top-0 left-0 -z-10 object-cover w-full h-full"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-7xl px-4 lg:px-16">
        {/* Left side: Text + social links */}
        <div className="order-2 lg:order-1 flex flex-col items-start justify-center">
          <h1 className="text-3xl font-bold leading-snug text-white md:font-extrabold lg:text-5xl lg:leading-snug">
            Hey, <br />
            I'm <span className="text-pink-500">{personalData.name}</span>, Professional{" "}
            <span className="text-[#16f2b3]">{personalData.designation}</span>.
          </h1>

          <div className="my-8 flex items-center gap-5 flex-wrap">
            <Link href={personalData.github} target="_blank" className="transition-all text-pink-500 hover:scale-125 duration-300">
              <BsGithub size={30} />
            </Link>
            <Link href={personalData.linkedIn} target="_blank" className="transition-all text-pink-500 hover:scale-125 duration-300">
              <BsLinkedin size={30} />
            </Link>
            <Link href={personalData.facebook} target="_blank" className="transition-all text-pink-500 hover:scale-125 duration-300">
              <FaFacebook size={30} />
            </Link>
            <Link href={personalData.instagram} target="_blank" className="transition-all text-pink-500 hover:scale-125 duration-300">
              <FaInstagram size={30} />
            </Link>
            <Link href={personalData.leetcode} target="_blank" className="transition-all text-pink-500 hover:scale-125 duration-300">
              <SiLeetcode size={30} />
            </Link>
            <Link href={personalData.twitter} target="_blank" className="transition-all text-pink-500 hover:scale-125 duration-300">
              <FaTwitterSquare size={30} />
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="#contact" className="bg-gradient-to-r to-pink-500 from-violet-600 p-[1px] rounded-full transition-all duration-300 hover:from-pink-500 hover:to-violet-600">
              <button className="px-3 text-xs md:px-8 py-3 md:py-4 bg-[#0d1224] rounded-full border-none text-center md:text-sm font-medium uppercase tracking-wider text-[#ffff] no-underline transition-all duration-200 ease-out  md:font-semibold flex items-center gap-1 hover:gap-3">
                <span>Contact me</span>
                <RiContactsFill size={16} />
              </button>
            </Link>

            <Link
              className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
              role="button"
              target="_blank"
              href={personalData.resume}
            >
              <span>Get Resume</span>
              <MdDownload size={16} />
            </Link>
          </div>
        </div>
        {/* Right side: Full-body transparent profile image with glow + floating + sparkle trail */}
        <div className="order-1 lg:order-2 flex items-center justify-center">
          <div className="relative w-64 h-96 sm:w-80 sm:h-[400px] lg:w-96 lg:h-[500px] group">
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-pink-500 to-violet-600 blur-3xl opacity-40 animate-pulse"></div>

            {/* Floating image */}
            <Image
              src={personalData.profile1} // transparent PNG
              alt={personalData.name}
              fill
              className="object-contain relative z-10 animate-float transition-all duration-300 group-hover:scale-105"
              priority
            />

            {/* Sparkle trail effect */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="w-full h-full relative">
                {[...Array(15)].map((_, i) => (
                  <span
                    key={i}
                    className={`absolute block w-1 h-1 bg-white rounded-full opacity-0 animate-sparkle`}
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tailwind animation for floating and sparkle */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        @keyframes sparkle {
          0% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1.2); }
          100% { opacity: 0; transform: scale(0); }
        }
        .animate-sparkle {
          animation: sparkle 1.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

export default HeroSection;
