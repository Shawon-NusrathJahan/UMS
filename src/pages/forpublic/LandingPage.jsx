import { Link } from "react-router-dom";
import logo from "../../assets/logo.svg";
import heroImage from "../../assets/hero-image.jpg";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import studentImage from "../../assets/studentImage.jpg";
import studentsGroup from "../../assets/studentsGroup.jpg";
import classroomImage from "../../assets/classroomImage.jpg";
import NewsEvents from "./NewsEvents";

export default function LandingPage() {
    return (
        <div className="max-w-7xl mx-auto ">

        {/* Navbar */}
        <div className="navbar bg-base-100 shadow-sm max-w-7xl mx-auto px-6">
            <div className="flex-1">
            <Link to="/" className="cursor-pointer">
                <img src={logo} alt="Logo" className="h-8 w-auto" />
            </Link>
            </div>
            <div className="flex-none">
            <ul className="menu menu-horizontal px-1">
                <li>
                <Link to="/register"
                    className="bg-orange-700 hover:bg-orange-800 text-white">
                    Enroll
                </Link>
                </li>
                <li>
                <details>
                    <summary>Login</summary>
                    <ul className="bg-base-100 p-2">
                    <li><a>Admin</a></li>
                    <li><a>Faculty</a></li>
                    <li><a>Student</a></li>
                    </ul>
                </details>
                </li>
            </ul>
            </div>
        </div>

        {/* Hero Section */}
        <section
            className="relative min-h-screen bg-cover bg-center px-12 flex items-center"
            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>

            <div className="relative z-10 max-w-7xl mx-auto w-full text-white flex justify-between">
            <div className="max-w-xl">
                <h1 className="text-4xl md:text-5xl font-bold">Welcome to UMS</h1>
                <p className="mt-4 text-lg text-gray-200">
                University of Muggle Sciences for all the smart students out there!
                </p>
                <div className="mt-6 flex gap-4">
                <button className="btn bg-red-700 hover:bg-red-800 text-white">
                    Enroll Now
                </button>
                <button className="btn btn-outline text-white border-white hover:bg-white hover:text-black">
                    Learn More
                </button>
                </div>
            </div>

            <div className="hidden md:flex flex-col gap-3">
                {[FaFacebookF, FaTwitter, FaLinkedinIn].map((Icon, i) => (
                <div
                    key={i}
                    className="w-10 h-10 flex items-center justify-center bg-orange-700 hover:bg-orange-800 cursor-pointer"
                >
                    <Icon size={18} />
                </div>
                ))}
            </div>
            </div>
        </section>

        {/* others */}
        <section className="min-h-screen flex items-center bg-white px-6">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 w-full">
                <div className="relative w-full lg:w-1/2 flex justify-center">
                    <img
                    src={studentImage}
                    className="max-h-[420px] w-auto object-cover"
                    />
                    <div className="absolute bottom-4 left-4 bg-white p-5 shadow-lg max-w-sm rounded-md">
                        <p className="text-sm text-gray-700">
                            “UMS helped me discover my strengths and prepare for the future.”
                        </p>
                        <p className="mt-2 text-xs font-semibold text-gray-900">
                            — Final Year Student
                        </p>
                    </div>
                </div>

                <div className="lg:w-1/2">
                    <h2 className="text-3xl font-bold text-gray-900 max-w-md">
                    Our mission is to prepare you for the prophecy
                    </h2>
                    <p className="mt-4 text-sm text-gray-500 max-w-md">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    </p>
                    <div className="flex gap-3 mt-6">
                        <button className="btn btn-sm bg-red-700 hover:bg-red-800 text-white">
                            Enroll Now
                        </button>
                        <button className="btn btn-sm btn-outline border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <section className="min-h-screen flex items-center bg-[#43040C] text-white px-6 sm:px-12 lg:px-54">
            <div className="max-w-7xl mx-auto w-full">
                <div className="flex flex-col md:flex-row justify-between mb-12">
                    <h2 className="text-3xl font-bold">We have the best-in-class programs</h2>
                    <p className="text-xs text-gray-300 max-w-sm text-justify">
                    Lorem ipsum dolor sit amet. Lorem ipsum dolor si, adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    </p>
                </div>

                <div className="relative flex justify-center">
                    <img
                    src={studentsGroup}
                    className="max-h-[450px] w-auto object-contain"
                    />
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
            </div>
        </section>

        <section className="min-h-screen flex items-center bg-white px-6 sm:px-12 lg:px-54">
            <div className="max-w-6xl mx-auto w-full text-center">
                <h2 className="text-3xl font-bold mb-4">
                    We help every student stand out from the rest
                </h2>
                <p className="text-sm text-gray-500 max-w-xl mb-10">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>

                <div className="relative flex justify-center">
                    <img
                    src={classroomImage}
                    className="max-h-[420px] w-auto object-cover"
                    />
                    <div className="absolute bottom-4 right-4 bg-white p-6 shadow-lg rounded-md">
                    {[
                        "World-class teachers",
                        "Well-equipped facilities",
                        "Excellent academics",
                    ].map((item, i) => (
                        <div key={i} className="flex justify-between gap-4 text-sm">
                        <span>{item}</span>
                        <span className="text-green-600">✔</span>
                        </div>
                    ))}
                    </div>
                </div>

                <div className="flex justify-center gap-3 mt-6">
                    <button className="btn btn-sm bg-red-700 hover:bg-red-800 text-white">
                    Enroll Now
                    </button>
                    <button className="btn btn-sm btn-outline border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white">
                    Learn More
                    </button>
                </div>
            </div>
        </section>

        <section className="min-h-fit flex items-center bg-[#43040C] text-white p-6 sm:p-8 lg:p-12">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 w-full">
                <h2 className="text-3xl font-bold">
                    Watch what a day in our college looks like
                </h2>

                <div className="flex flex-col items-end gap-2">
                    {[1, 2, 3].map(i => (
                    <div key={i} className="w-16 h-2 bg-orange-600"></div>
                    ))}
                </div>

                <div>
                    <p className="text-sm text-gray-300 mb-6">
                    Learn the syntax of success through real-world experience.
                    </p>
                    <div className="flex gap-3">
                    <button className="btn btn-sm bg-orange-600 hover:bg-orange-700 text-white">
                        Enroll Now
                    </button>
                    <button className="btn btn-sm btn-outline border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white">
                        Learn More
                    </button>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="flex gap-4">
                    <span className="text-orange-600 text-xl">✉</span>
                    <div>
                        <p className="text-sm text-gray-300">Send us an email</p>
                        <p className="text-lg">admissions@ums.edu</p>
                    </div>
                    </div>
                    <div className="flex gap-4">
                    <span className="text-orange-600 text-xl">📞</span>
                    <div>
                        <p className="text-sm text-gray-300">Give us a call</p>
                        <p className="text-lg">+880 1234 567890</p>
                    </div>
                    </div>
                </div>
            </div>
        </section>

        <NewsEvents/>

        </div>
    );
}
