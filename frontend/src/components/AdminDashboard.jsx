import React, { useState, useEffect } from "react";
import { Users, Briefcase, Award, Mail, Phone, Clock } from "lucide-react";

// A small, reusable component for stat cards
const StatCard = ({ title, value, icon, details }) => (
  <div className="bg-white p-6 rounded-lg shadow">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-gray-800">{value}</p>
      </div>
      <div className="bg-blue-100 p-3 rounded-full">{icon}</div>
    </div>
    {details && (
      <div className="mt-4 text-xs text-gray-600 space-y-1">
        {details.map((detail) => (
          <div key={detail._id} className="flex justify-between">
            <span>{detail._id || "N/A"}</span>
            <span className="font-semibold">{detail.count}</span>
          </div>
        ))}
      </div>
    )}
  </div>
);

const AdminDashboard = ({ token }) => {
  const [stats, setStats] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");
        const headers = { Authorization: `Bearer ${token}` };

        const [statsRes, appsRes] = await Promise.all([
          fetch(`${import.meta.env.VITE_API_BASE_URL}/api/admin/stats`, {
            headers,
          }),
          fetch(`${import.meta.env.VITE_API_BASE_URL}/api/admin/applications`, {
            headers,
          }),
        ]);

        if (!statsRes.ok || !appsRes.ok) {
          throw new Error("Failed to fetch dashboard data.");
        }

        const statsData = await statsRes.json();
        const appsData = await appsRes.json();

        setStats(statsData.data);
        setApplications(appsData.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  if (loading)
    return (
      <div className="text-center p-10 font-semibold">Loading Dashboard...</div>
    );
  if (error)
    return <div className="text-center p-10 text-red-600">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Applicants"
          value={stats.totalApplicants}
          icon={<Users className="h-6 w-6 text-blue-600" />}
        />
        <StatCard
          title="By Position"
          value={stats.applicationsByPosition.length}
          icon={<Briefcase className="h-6 w-6 text-blue-600" />}
          details={stats.applicationsByPosition}
        />
        <StatCard
          title="By Qualification"
          value={stats.applicationsByQualification.length}
          icon={<Award className="h-6 w-6 text-blue-600" />}
          details={stats.applicationsByQualification}
        />
      </div>

      {/* Applications List */}
      <div className="bg-white rounded-lg shadow">
        <h2 className="p-6 text-xl font-bold text-gray-700 border-b">
          All Applications
        </h2>
        <div className="space-y-4 p-4">
          {applications.map((app) => (
            <div
              key={app._id}
              className="bg-white border rounded-lg p-4 transition hover:shadow-md"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                {/* Photo */}
                <div className="md:col-span-1 flex justify-center">
                  <img
                    src={app.photographUrl}
                    alt={app.fullName}
                    className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                  />
                </div>

                {/* Main Info */}
                <div className="md:col-span-4 text-center md:text-left">
                  <p className="font-bold text-lg text-gray-800">
                    {app.fullName}
                  </p>
                  <p className="text-sm text-gray-500">
                    {app.positionAppliedFor}
                  </p>
                </div>

                {/* Contact Info */}
                <div className="md:col-span-3 text-sm text-gray-600 space-y-1 text-center md:text-left">
                  <p className="flex items-center justify-center md:justify-start">
                    <Mail className="w-4 h-4 mr-2 text-gray-400" /> {app.email}
                  </p>
                  <p className="flex items-center justify-center md:justify-start">
                    <Phone className="w-4 h-4 mr-2 text-gray-400" />{" "}
                    {app.mobile}
                  </p>
                </div>

                {/* Details */}
                <div className="md:col-span-2 text-sm text-gray-600 space-y-1 text-center md:text-left">
                  <p>
                    <strong>Qual:</strong> {app.highestQualification}
                  </p>
                  <p>
                    <strong>Category:</strong> {app.casteCategory}
                  </p>
                </div>

                {/* Timestamp */}
                <div className="md:col-span-2 text-xs text-gray-500 flex items-center justify-center md:justify-end text-center md:text-right">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>{new Date(app.createdAt).toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
