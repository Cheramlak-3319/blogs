import React, { useState } from "react";
import { FaCog, FaHome, FaPlayCircle, FaTimes, FaTv } from "react-icons/fa";
import MovieLists from "./Home";
import TvSeries from "./TvSeries";
import Setting from "./Setting";
import Stream from "./Stream";

export type SideBarProps = {
  isOpen: boolean;
  toggleSidebar: () => void;
};

const tabsData = [
  {
    id: "home",
    icon: <FaHome />,
    label: "Home",
    content: <MovieLists />,
  },
  {
    id: "tv-guide",
    icon: <FaTv />,
    label: "TV Guidelines",
    content: <TvSeries />,
  },
  {
    id: "settings",
    icon: <FaCog />,
    label: "Settings",
    content: <Setting />,
  },
  {
    id: "stream",
    icon: <FaPlayCircle />,
    label: "Stream",
    content: <Stream />,
  },
];

const SideBar: React.FC<SideBarProps> = ({ isOpen, toggleSidebar }) => {
  const [activeTab, setActiveTab] = useState(tabsData[0].id);

  return (
    <>
      {/* Sidebar Panel */}
      <aside
        className={`fixed top-0 left-0 h-screen w-[250px] bg-gray-100 shadow-lg shadow-yellow-600 transform transition-transform duration-300 z-30 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b">
          <h2 className="font-bold text-xl text-yellow-700">Menu</h2>
          <button
            onClick={toggleSidebar}
            className="text-2xl text-gray-700 hover:text-yellow-600"
          >
            <FaTimes />
          </button>
        </div>

        <nav className="flex flex-col mt-4 space-y-2 text-gray-700">
          {tabsData.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-6 py-2 rounded-lg text-left transition-all ${
                activeTab === tab.id
                  ? "bg-yellow-200 font-semibold text-yellow-800"
                  : "hover:bg-yellow-100 text-gray-700"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Active Content Section */}
      <main className="ml-[260px] p-6 mt-10">
        {tabsData.find((tab) => tab.id === activeTab)?.content}
      </main>
    </>
  );
};

export default SideBar;
