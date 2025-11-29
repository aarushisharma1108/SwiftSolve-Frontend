// src/pages/Dashboard.jsx
import { Outlet, Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg">
        <div className="p-6 text-2xl font-bold text-gray-600">SwiftSolve</div>
        <nav className="space-y-2 px-4">
          <Link
            to="/student/issues"
            className="block rounded-lg px-4 py-2 hover:bg-blue-100"
          >
            All Issues
          </Link>
          <Link
            to="/student/raiseIssue"
            className="block rounded-lg px-4 py-2 hover:bg-blue-100"
          >
            Raise an Issue
          </Link>
          <Link
            to="/student/myissues"
            className="block rounded-lg px-4 py-2 hover:bg-blue-100"
          >
            My Issues
          </Link>
          <Link
            to="/student/settings"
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
          <h1 className="text-xl font-semibold">Student's Dashboard</h1>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-500 text-white rounded-full flex items-center justify-center text-lg font-bold">
              {/* {user?.name?.[0]?.toUpperCase() || "U"} */}S
            </div>
            {/* <span className="font-medium text-gray-700">
              {user?.name || "User"}
            </span> */}
          </div>
        </header>

        {/* Content changes based on route */}
        <main className="flex-1 p-6">
          <Outlet /> {/* ✅ nested route content renders here */}
        </main>
      </div>
    </div>
  );
}
