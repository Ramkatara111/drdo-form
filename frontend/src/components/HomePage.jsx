// src/components/HomePage.jsx
import React from 'react';
import { User, Shield } from 'lucide-react';

const HomePage = ({ setView }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-900">DRDO Recruitment Portal</h1>
        <p className="text-gray-600 mt-2">Solid State Physics Laboratory (SSPL)</p>
      </div>
      <div className="flex space-x-4 sm:space-x-8">
        <button
          onClick={() => setView('applicant')}
          className="flex flex-col items-center justify-center p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow w-40 h-40"
        >
          <User className="w-12 h-12 text-blue-900 mb-2" />
          <span className="font-semibold text-lg">Applicant</span>
        </button>
        <button
          onClick={() => setView('admin-login')}
          className="flex flex-col items-center justify-center p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow w-40 h-40"
        >
          <Shield className="w-12 h-12 text-green-700 mb-2" />
          <span className="font-semibold text-lg">Admin</span>
        </button>
      </div>
    </div>
  );
};

export default HomePage;