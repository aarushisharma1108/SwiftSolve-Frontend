import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import IssueDetail from "./pages/Issuedetails";
import RaiseIssue from "./pages/Raiseissue";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import Settings from "./pages/Setting";
import Overview from "./pages/Overview";
import StudentBar from "./components/StudentBar";
import AllIssues from "./components/AllIssues";
import RaiseStdIssue from "./components/RaiseStdIssue";
import MyIssues from "./components/MyIssues";
import StdSettings from "./components/StudentSettings";
import ProtectedRoute from "./components/ProtectedRoutes";

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Admin routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<Overview />} />
        <Route path="issues" element={<IssueDetail />} />
        <Route path="raiseIssue" element={<RaiseIssue />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Protected Student routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentBar />
          </ProtectedRoute>
        }
      >
        <Route path="issues" element={<AllIssues />} />
        <Route path="raiseIssue" element={<RaiseStdIssue />} />
        <Route path="myissues" element={<MyIssues />} />
        <Route path="settings" element={<StdSettings />} />
      </Route>
    </Routes>
  );
}

export default App;
