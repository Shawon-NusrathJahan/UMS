"use client";

import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import heroImage from "../../assets/hero-image.jpg";
import studentImage from "../../assets/studentImage.jpg";
import studentsGroup from "../../assets/studentsGroup.jpg";
import classroomImage from "../../assets/classroomImage.jpg";
import NewsEvents from "./NewsEvents";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Main Content Wrapper */}
      <div className="flex flex-col mx-2xl px-2 sm:px-4 lg:px-6">

        {/* Hero Section */}
        <section
          className="relative min-h-screen bg-cover bg-center flex items-center px-6 sm:px-8 lg:px-12"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
          <div className="relative z-10 w-full flex flex-col md:flex-row justify-between items-center gap-6 text-white">
            <div className="max-w-xl text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold">Welcome to UMS</h1>
              <p className="mt-4 text-lg text-gray-200">
                University of Muggle Sciences for all the smart students out there!
              </p>
              <div className="mt-6 flex justify-center md:justify-start gap-4">
                <Link to="/register" className="btn bg-red-700 hover:bg-red-800 text-white">
                  Enroll Now
                </Link>
                <Link
                  to="#"
                  className="btn btn-outline text-white border-white hover:bg-white hover:text-black"
                >
                  Learn More
                </Link>
              </div>
            </div>

            <div className="hidden md:flex flex-col gap-3">
              {[FaFacebookF, FaTwitter, FaLinkedinIn].map((Icon, i) => (
                <div
                  key={i}
                  className="w-10 h-10 flex items-center justify-center bg-orange-700 hover:bg-orange-800 cursor-pointer rounded"
                >
                  <Icon size={18} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission / About Section */}
        <section className="flex flex-col lg:flex-row items-center gap-16 p-6 sm:p-8 lg:p-12 bg-[#FFF8F0]">
          <div className="relative w-full lg:w-1/2 flex justify-center">
            <img
              src={studentImage}
              className="max-h-[420px] w-auto object-cover rounded-lg shadow-md"
            />
            <div className="absolute bottom-4 left-4 bg-white p-5 shadow-lg max-w-sm rounded-md">
              <p className="text-sm text-gray-700">
                “UMS helped me discover my strengths and prepare for the future.”
              </p>
              <p className="mt-2 text-xs font-semibold text-gray-900">— Final Year Student</p>
            </div>
          </div>

          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-gray-900 max-w-md">
              Our mission is to prepare you for the prophecy
            </h2>
            <p className="mt-4 text-sm text-gray-500 max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <div className="flex justify-center lg:justify-start gap-3 mt-6">
              <Link to="/register" className="btn btn-sm bg-red-700 hover:bg-red-800 text-white">
                Enroll Now
              </Link>
              <Link
                to="#"
                className="btn btn-sm btn-outline border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white"
              >
                Learn More
              </Link>
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="flex flex-col gap-6 bg-[#43040C] text-white p-6 sm:p-8 lg:p-12 rounded-lg">
          <div className="flex flex-col md:flex-row justify-between mb-12 gap-6">
            <h2 className="text-3xl font-bold">We have the best-in-class programs</h2>
            <p className="text-xs text-gray-300 max-w-sm text-justify">
              Lorem ipsum dolor sit amet. Lorem ipsum dolor si, adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          <div className="relative flex justify-center">
            <img src={studentsGroup} className="max-h-[450px] w-auto object-contain rounded-lg" />
            <div className="absolute bottom-4 bg-white text-gray-900 p-6 shadow-lg flex gap-10 rounded-md">
              <div>
                <p className="text-6xl font-bold text-orange-700">96+</p>
                <p className="text-xl">Courses</p>
              </div>
              <div>
                <p className="text-6xl font-bold text-orange-700">24+</p>
                <p className="text-xl">Programs</p>
              </div>
            </div>
          </div>
        </section>

        {/* Facilities Section */}
        <section className="flex flex-col items-center text-center gap-10 p-6 sm:p-8 lg:p-12 bg-[#FFF8F0]">
          <h2 className="text-3xl font-bold mb-4">We help every student stand out from the rest</h2>
          <p className="text-sm text-gray-500 max-w-xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <div className="relative flex justify-center">
            <img src={classroomImage} className="max-h-[420px] w-auto object-cover rounded-lg" />
            <div className="absolute bottom-4 right-4 bg-white p-6 shadow-lg rounded-md space-y-2">
              {["World-class teachers", "Well-equipped facilities", "Excellent academics"].map((item, i) => (
                <div key={i} className="flex justify-between gap-4 text-sm">
                  <span>{item}</span>
                  <span className="text-green-600">✔</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-3 mt-6">
            <Link to="/register" className="btn btn-sm bg-red-700 hover:bg-red-800 text-white">
              Enroll Now
            </Link>
            <Link
              to="#"
              className="btn btn-sm btn-outline border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white"
            >
              Learn More
            </Link>
          </div>
        </section>

        {/* News & Events */}
        <NewsEvents />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
