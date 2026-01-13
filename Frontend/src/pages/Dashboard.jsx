import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Plus,
  Home,
  TrendingUp,
  Users,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

//  Modern Navbar Component
const ModernNavbar = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-900/95 backdrop-blur-md shadow-lg shadow-blue-500/10"
          : "bg-slate-900/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-violet-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-gradient-to-br from-blue-500 to-violet-600 p-2 rounded-xl">
                <Calendar className="w-7 h-7 text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                EventEase
              </span>
              <span className="text-xs text-slate-400 -mt-1">
                Plan. Create. Celebrate.
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => navigate("/")}
              className="px-4 py-2 text-slate-300 hover:text-white relative group transition-colors duration-300"
            >
              <span className="relative z-10">Dashboard</span>
            </button>

            <button
              onClick={() => navigate("/add-event")}
              className="relative px-6 py-2.5 overflow-hidden group rounded-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-violet-600 group-hover:from-blue-500 group-hover:to-violet-500 transition-all duration-300"></div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
              <span className="relative flex items-center gap-2 text-white font-medium">
                <Plus className="w-5 h-5" /> Add Event
              </span>
            </button>

            <button className="ml-3 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105">
              <span>U</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

//  Sidebar Component
const ModernSidebar = () => {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const navigate = useNavigate();

  const navigation = [
    { name: "Dashboard", path: "/", icon: <Home className="w-5 h-5" /> },
    {
      name: "Add Event",
      path: "/add-event",
      icon: <Plus className="w-5 h-5" />,
    },
    {
      name: "My Events",
      path: "/events",
      icon: <Calendar className="w-5 h-5" />,
    },
  ];

  function handlechange(name, path) {
    setActiveItem(name);
    navigate(path);
  }

  return (
    <aside className="fixed left-0 top-20 w-72 h-screen bg-gradient-to-b from-slate-900 to-slate-950 border-r border-slate-800/50 p-6 overflow-y-auto">
      <nav className="space-y-2">
        {navigation.map((item) => (
          <button
            key={item.name}
            onClick={() => handlechange(item.name, item.path)}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${
              activeItem === item.name
                ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/30"
                : "text-slate-400 hover:text-white hover:bg-slate-800/50"
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
            {activeItem === item.name && (
              <Sparkles className="ml-auto w-4 h-4" />
            )}
          </button>
        ))}
      </nav>
    </aside>
  );
};

//  Event Card
const EventCard = ({ id, title, date, time, location, status }) => {
  const navigate = useNavigate();
  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl hover:border-blue-500/40 transition-all duration-300">
      <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-slate-400 mb-1 flex items-center gap-2">
        <Calendar className="w-4 h-4" /> {date}
      </p>
      <p className="text-slate-400 mb-1 flex items-center gap-2">
        <Clock className="w-4 h-4" /> {time}
      </p>
      <p className="text-slate-400 mb-3 flex items-center gap-2">
        <MapPin className="w-4 h-4" /> {location}
      </p>
      <span
        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
          status === "completed"
            ? "bg-emerald-500/20 text-emerald-300"
            : status === "today"
            ? "bg-yellow-500/20 text-yellow-300"
            : "bg-blue-500/20 text-blue-300"
        }`}
      >
        {status}
      </span>

      <button
        onClick={() => navigate(`/events/${id}`)}
        className="block mt-4 text-blue-400 hover:text-blue-300 text-sm font-medium"
      >
        View Details →
      </button>
    </div>
  );
};

//  Main Dashboard
const Dashboard = () => {
  const [eventCount, setEventCount] = useState(0);
  const [events, setEvents] = useState([]);
  const [upcomingCount, setUpcomingCount] = useState(0);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/events/count")
      .then((res) => res.json())
      .then((data) => setEventCount(data.count))
      .catch((err) => console.error(err));

    fetch("http://127.0.0.1:8000/events")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        const upcoming = data.filter((e) => e.status === "pending").length;
        setUpcomingCount(upcoming);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <ModernNavbar />
      <div className="flex pt-20">
        <ModernSidebar />
        <main className="flex-1 ml-72 p-8">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-slate-400 mb-8">
            Overview of your upcoming and completed events.
          </p>

          {/*  Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard
              title="Total Events"
              value={eventCount}
              icon={<Calendar className="w-6 h-6 text-white" />}
              color="from-blue-400 to-blue-600"
            />
            <StatCard
              title="Upcoming"
              value={eventCount - upcomingCount}
              icon={<Clock className="w-6 h-6 text-white" />}
              color="from-emerald-400 to-emerald-600"
            />
            <StatCard
              title="Completed"
              value={upcomingCount}
              icon={<TrendingUp className="w-6 h-6 text-white" />}
              color="from-violet-400 to-violet-600"
            />
          </div>

          {/*  Events List */}
          <h2 className="text-2xl font-bold text-white mb-6">All Events</h2>
          {events.length === 0 ? (
            <p className="text-slate-500">No events found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

//  StatCard Component
const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl hover:border-blue-500/30 transition-all duration-300">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-slate-400 text-sm mb-1">{title}</p>
        <h3
          className={`text-3xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent`}
        >
          {value}
        </h3>
      </div>
      <div
        className={`p-3 bg-gradient-to-br ${color} rounded-xl shadow-lg shadow-blue-500/30`}
      >
        {icon}
      </div>
    </div>
  </div>
);

export default Dashboard;

