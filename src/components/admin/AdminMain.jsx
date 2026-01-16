import React, { useState } from "react";
import AdminPortfolio from "./AdminPortfolio";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import AdminContact from "./AdminContact";
const AdminMain = () => {
  const [activeTab, setActiveTab] = useState(null);
  const navigate = useNavigate();
  const handleLogout = async () => {
  try {
    await signOut(auth);
    navigate("/"); // or "/" or "/admin-login"
  } catch (error) {
    console.error("Logout failed:", error);
  }
};


  const renderContent = () => {
    switch (activeTab) {
      case "portfolio":
        return <AdminPortfolio />;
      case "contact":
        return <AdminContact />;
      default:
        return null;
    }
  };

  return (
    <div className="pt-20 lg:pt-24">
      {/* Welcome Section */}
      <section className="w-full px-4 sm:px-6 py-6">
        <div
          className="mx-auto max-w-[1400px] rounded-xl flex items-center justify-center"
          style={{ backgroundColor: "rgb(68, 54, 34)" }}
        >
          <h2 className="text-white font-bold text-2xl sm:text-3xl md:text-4xl text-center py-10 sm:py-14">
            Welcome to Admin Panel
          </h2>
        </div>
      </section>

      {/* Tabs */}
      <section className="w-full px-4 sm:px-6">
        <div className="mx-auto max-w-[1400px] flex gap-4 border-b">
          {[
            { id: "portfolio", label: "Portfolio" },
            { id: "contact", label: "Contact" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm font-medium transition border-b-2 ${
                activeTab === tab.id
                  ? "border-black text-black"
                  : "border-transparent text-gray-500 hover:text-black"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button
            onClick={handleLogout}
            className="ml-auto px-5 py-2 text-sm mb-2 font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition"
          >
            Logout
          </button>

        </div>
      </section>

      {/* Tab Content */}
      {activeTab && (
        <section className="w-full px-4 sm:px-6 py-10">
          <div className="mx-auto max-w-[1400px]">
            {renderContent()}
          </div>
        </section>
      )}
    </div>
  );
};

export default AdminMain;