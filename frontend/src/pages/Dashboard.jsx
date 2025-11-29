import { Outlet, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("user");
    if (data) {
      setUser(JSON.parse(data));
    }
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg">
        <div className="p-6 text-2xl font-bold text-gray-600">SwiftSolve</div>
        <nav className="space-y-2 px-4">
          <Link
            to="/dashboard"
            className="block rounded-lg px-4 py-2 hover:bg-blue-100"
          >
            Overview
          </Link>
          <Link
            to="/dashboard/issues"
            className="block rounded-lg px-4 py-2 hover:bg-blue-100"
          >
            Issues
          </Link>
          <Link
            to="/dashboard/settings"
            className="block rounded-lg px-4 py-2 hover:bg-blue-100"
          >
            Settings
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between bg-white p-4 shadow">
          <h1 className="text-xl font-semibold">Admin's Dashboard</h1>

          {/* USER PROFILE */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-500 text-white rounded-full flex items-center justify-center text-lg font-bold">
              {/* {user?.name?.[0]?.toUpperCase() || "U"} */}A
            </div>
            {/* <span className="font-medium text-gray-700">
              {user?.name || "User"}
            </span> */}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
