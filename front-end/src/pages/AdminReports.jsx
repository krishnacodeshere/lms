import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchAdminStats } from "../redux/adminSlice";
import { FiUsers, FiBook, FiClipboard, FiArrowLeft, FiBarChart2 } from "react-icons/fi";
import Loader from "../components/Loader";

const AdminReports = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { totalUsers = 0, totalCourses = 0, totalExams = 0, loading, error } = useSelector(
    (state) => state.admin
  );

  useEffect(() => {
    dispatch(fetchAdminStats());
  }, [dispatch]);

  const maxMetric = Math.max(totalUsers, totalCourses, totalExams, 1);

  const metrics = [
    {
      label: "Total Users",
      value: totalUsers,
      color: "bg-blue-600",
      icon: FiUsers,
      iconColor: "text-blue-600",
      link: "/admin/usersList",
      linkLabel: "View Users",
    },
    {
      label: "Total Courses",
      value: totalCourses,
      color: "bg-emerald-600",
      icon: FiBook,
      iconColor: "text-emerald-600",
      link: "/admin/coursesList",
      linkLabel: "View Courses",
    },
    {
      label: "Total Exams",
      value: totalExams,
      color: "bg-rose-600",
      icon: FiClipboard,
      iconColor: "text-rose-600",
      link: "/admin/exams",
      linkLabel: "View Exams",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate("/admin/Dash")}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
        >
          <FiArrowLeft /> Back to Dashboard
        </button>

        <div className="flex items-center gap-3 mb-2">
          <FiBarChart2 className="text-3xl text-blue-700" />
          <h1 className="text-3xl font-bold text-gray-800">Reports &amp; Analytics</h1>
        </div>
        <p className="text-gray-600 mb-6">
          Live platform overview powered by your MongoDB statistics.
        </p>

        {loading && <Loader message="Loading analytics..." />}
        {error && <p className="text-red-500 mb-4">{error}</p>}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {metrics.map(({ label, value, icon: Icon, iconColor, link, linkLabel }) => (
            <div key={label} className="bg-white rounded-xl shadow p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">
                    {loading ? "..." : value}
                  </p>
                </div>
                <Icon className={`text-4xl ${iconColor}`} />
              </div>
              <Link
                to={link}
                className="mt-4 text-sm font-medium text-blue-600 hover:underline"
              >
                {linkLabel} →
              </Link>
            </div>
          ))}
        </div>

        {/* Simple Bar Breakdown */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-5">Platform Content Breakdown</h2>
          <div className="space-y-5">
            {metrics.map(({ label, value, color }) => {
              const widthPct = Math.round((value / maxMetric) * 100);
              return (
                <div key={label}>
                  <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                    <span>{label}</span>
                    <span>{loading ? "..." : value}</span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${color} rounded-full transition-all duration-500`}
                      style={{ width: `${loading ? 0 : widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
