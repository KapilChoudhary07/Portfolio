import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Code2,
  MessageSquare,
  TrendingUp,
  LogOut
} from "lucide-react";
import { useEffect, useState } from "react";
import API from "../services/api";

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadMessages, setUnreadMessages] = useState(0);

useEffect(() => {
  const fetchUnreadMessages = async () => {
    try {
      const token = localStorage.getItem("adminToken");

      const response = await API.get("/contacts", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const contacts = response.data.contacts || [];

      setUnreadMessages(
        contacts.filter((message) => message.status !== "read").length
      );

    } catch (error) {
      console.error("Notification Error:", error);
    }
  };

  fetchUnreadMessages();

  const interval = setInterval(fetchUnreadMessages, 30000);

  return () => clearInterval(interval);
}, []);

  const menuItems = [
    { name: "Overview", icon: LayoutDashboard, path: "/admin" },
    { name: "Projects", icon: FolderKanban, path: "/admin/projects" },
    { name: "Skills", icon: Code2, path: "/admin/skills" },
    { name: "Messages", icon: MessageSquare, path: "/admin/messages" },
    { name: "Analytics", icon: TrendingUp, path: "/admin/analytics" }
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[#080816] pt-20 flex">

      {/* Sidebar */}
<aside className="hidden md:flex w-64 fixed left-0 top-20 bottom-0 z-40 bg-[#111125] border-r border-white/10 p-6 flex-col">
        <h2 className="text-xl font-bold mb-10">
          Admin <span className="text-purple-400">Panel</span>
        </h2>

        <nav className="space-y-3 flex-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition ${
                  isActive
                    ? "bg-purple-600 text-white"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
              <Icon size={20} />

<span className="flex-1 text-left">
  {item.name}
</span>

{item.name === "Messages" && unreadMessages > 0 && (
  <span className="min-w-6 h-6 px-2 flex items-center justify-center rounded-full bg-red-500 text-white text-xs font-bold">
    {unreadMessages}
  </span>
)}
              </button>
            );
          })}
        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 text-red-400 hover:bg-red-500/10 p-3 rounded-xl transition"
        >
          <LogOut size={20} />
          Logout
        </button>

      </aside>

      {/* Page Content */}
<main className="w-full min-w-0 md:ml-64 md:w-[calc(100%-16rem)] p-6 md:p-10 overflow-x-hidden">        <Outlet />
      </main>

    </div>
  );
};

export default AdminLayout;