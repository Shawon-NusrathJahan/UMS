import { FaCalendarAlt, FaClock } from "react-icons/fa";
import newsEventsImage from "../../assets/newsEvents.jpg";

/*
const events = [
  {
    id: 1,
    title: "Orientation Program for Freshers",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    date: "20 Aug 2025",
    time: "10:00 AM",
  },
];

{events.slice(0, 3).map(event => (
  <div key={event.id} className="border-b pb-4 space-y-2">
    <h4 className="text-sm font-semibold text-gray-800">
      {event.title}
    </h4>
    <p className="text-xs text-gray-500">
      {event.description}
    </p>
    <div className="flex items-center gap-4 text-xs text-gray-500">
      <div className="flex items-center gap-1">
        <FaCalendarAlt />
        <span>{event.date}</span>
      </div>
      <div className="flex items-center gap-1">
        <FaClock />
        <span>{event.time}</span>
      </div>
    </div>
  </div>
))}
*/

{/* News & Events */}

export default function NewsEvents() {
    return (
      
      <section className="min-h-screen bg-white my-6 px-6 sm:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto w-full space-y-10">

          {/* TOP: Heading + Button (full width) */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                News & Events
              </h2>
              <p className="text-sm text-gray-500 max-w-md mt-2">
                Stay updated with the latest announcements, academic news,
                and important university events.
              </p>
            </div>

            {/* Button moves naturally on mobile */}
            <button className="btn btn-sm bg-red-700 hover:bg-red-800 text-white w-fit">
              Browse all articles
            </button>
          </div>

          {/* CONTENT: Image + Events */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">

            {/* LEFT: Image (2/3 width) */}
            <div className="lg:col-span-2 space-y-6">
              <div className="relative">
                <img
                  src={newsEventsImage}
                  className="w-full max-h-[420px] object-cover rounded-md"
                />

                <div className="absolute bottom-6 left-6 bg-white p-6 shadow-lg max-w-md rounded-md">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    How to make your college application stand out
                  </h3>

                  <div className="flex items-center gap-4">
                    <button className="btn btn-xs bg-orange-600 hover:bg-orange-700 text-white">
                      Education
                    </button>
                    <span className="text-xs text-gray-500">
                      12 Aug, 2025
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Upcoming Events */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-300 pb-3">
                Upcoming Events
              </h3>

              {[1, 2, 3].map((_, i) => (
                <div
                  key={i}
                  className="border-b border-gray-200 pb-4 space-y-2 last:border-b-0"
                >
                  <h4 className="text-sm font-semibold text-gray-800">
                    Orientation Program for Freshers
                  </h4>

                  <p className="text-xs text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>

                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <FaCalendarAlt />
                      <span>20 Aug 2025</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaClock />
                      <span>10:00 AM</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

    );
}
