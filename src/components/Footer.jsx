import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      {/* Contact Section */}
      <section className="min-h-fit flex items-center bg-[#43040C] text-white mx-2xl px-6 sm:px-8 lg:px-12">
        <div className="mx-2xl grid md:grid-cols-2 gap-12 w-full">
          <div>
            <h2 className="text-3xl font-bold">Watch what a day in our college looks like</h2>
            <div className="flex flex-col items-end gap-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-16 h-2 bg-orange-600 rounded"></div>
              ))}
            </div>
            <p className="text-sm text-gray-300 mt-4 mb-6">
              Learn the syntax of success through real-world experience.
            </p>
            <div className="flex gap-3">
              <Link
                className="btn btn-sm bg-orange-600 hover:bg-orange-700 text-white"
                to="/register"
              >
                Enroll Now
              </Link>
              <Link
                className="btn btn-sm btn-outline border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
                to="#"
              >
                Learn More
              </Link>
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

      <footer className="bg-[#43040C] text-gray-100 mx-2xl p-6 sm:p-8 lg:p-12 text-center text-sm">
        University Management System © 2025
      </footer>
    </>
  );
}
