import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const EventDetails = () => {
  const [events, setEvents] = useState([]); // array of events
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://127.0.0.1:8000/events")
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error(" Error fetching events:", err));
  }, []);

  if (events.length === 0) {
    return (
      <p className="text-gray-600 text-center mt-10">
        Loading event details...
      </p>
    );
  }

  const handleDelete = async (id) => {
  try {
    const response = await fetch(`http://127.0.0.1:8000/events/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete event");
    }

    const data = await response.json();
    console.log(data.message); // "Event deleted successfully"

    // Navigate back or refresh the list
    navigate("/");
  } catch (error) {
    console.error("Error deleting event:", error);
  }
};


  return (
    <div className="max-w-5xl mx-auto space-y-10 py-10">
      {events.map((event) => (
        <div
          key={event.id}
          className="bg-[#0F172A] rounded-xl p-8 shadow-lg border border-[#1E40AF]/10"
        >
          <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-start">
              <h1 className="text-3xl font-bold text-[#E2E8F0]">
                {event.title}
              </h1>
              <div className="flex gap-4">
                <button
                  onClick={() => navigate(`/events/${event.id}/edit`)}
                  className="inline-flex items-center px-4 py-2 bg-[#1E40AF] text-[#E2E8F0] rounded-lg hover:bg-[#3B82F6] transition-colors duration-300"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(event.id)}
                  className="inline-flex items-center px-4 py-2 bg-red-600 text-[#E2E8F0] rounded-lg hover:bg-red-700 transition-colors duration-300"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                  Delete
                </button>
              </div>
            </div>

            {/* Event Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <svg
                    className="w-6 h-6 text-[#3B82F6]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-lg text-[#E2E8F0]">{event.date}</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    className="w-6 h-6 text-[#3B82F6]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-lg text-[#E2E8F0]">{event.time}</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    className="w-6 h-6 text-[#3B82F6]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span className="text-lg text-[#E2E8F0]">
                    {event.location}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <svg
                    className="w-6 h-6 text-[#3B82F6]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  <span className="text-lg text-[#E2E8F0]">
                    {event.attendees} Attendees
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    className="w-6 h-6 text-[#3B82F6]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-lg text-[#E2E8F0]">{event.status}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="border-t border-[#1E40AF]/10 pt-6">
              <h2 className="text-xl font-semibold text-[#E2E8F0] mb-4">
                Description
              </h2>
              <p className="text-[#E2E8F0]/80 leading-relaxed">
                {event.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EventDetails;
