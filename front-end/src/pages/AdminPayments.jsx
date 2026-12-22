import React from "react";
import { useNavigate } from "react-router-dom";
import { FiDollarSign, FiCreditCard, FiCheckCircle, FiClock, FiArrowLeft } from "react-icons/fi";

const AdminPayments = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate("/admin/Dash")}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
        >
          <FiArrowLeft /> Back to Dashboard
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">Payments</h1>
        <p className="text-gray-600 mb-6">
          Track course purchases, revenue, and transaction status across DevDojo LMS.
        </p>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-white p-5 rounded-xl shadow flex items-center gap-3">
            <FiDollarSign className="text-3xl text-emerald-600" />
            <div>
              <p className="text-sm text-gray-500">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-800">₹0</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow flex items-center gap-3">
            <FiCheckCircle className="text-3xl text-blue-600" />
            <div>
              <p className="text-sm text-gray-500">Completed</p>
              <p className="text-2xl font-bold text-gray-800">0</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow flex items-center gap-3">
            <FiClock className="text-3xl text-amber-500" />
            <div>
              <p className="text-sm text-gray-500">Pending</p>
              <p className="text-2xl font-bold text-gray-800">0</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow flex items-center gap-3">
            <FiCreditCard className="text-3xl text-purple-600" />
            <div>
              <p className="text-sm text-gray-500">Gateway</p>
              <p className="text-lg font-bold text-gray-800">Free / Not Set</p>
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">Recent Transactions</h2>
            <span className="text-xs px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-medium">
              All courses are currently free
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-700">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-6 py-3">Transaction ID</th>
                  <th className="px-6 py-3">User</th>
                  <th className="px-6 py-3">Course</th>
                  <th className="px-6 py-3">Amount</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                    No payment transactions yet. Connect Stripe in the backend to accept paid course enrollments.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPayments;
