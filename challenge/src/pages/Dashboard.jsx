import React from 'react';

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      
      
      <div className="w-64 bg-white shadow-md">
        <div className="p-6 text-xl font-bold border-b">Dashboard</div>
        <ul className="p-4 space-y-4">
          <li className="hover:bg-gray-200 p-2 rounded cursor-pointer">Home</li>
          <li className="hover:bg-gray-200 p-2 rounded cursor-pointer">Profile</li>
          <li className="hover:bg-gray-200 p-2 rounded cursor-pointer">Settings</li>
          <li className="hover:bg-gray-200 p-2 rounded cursor-pointer">Logout</li>
        </ul>
      </div>

      
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-semibold mb-4">Welcome to your Dashboard</h1>
        <p className="text-gray-700">
          This is your main dashboard area. You can add charts, stats, tables, or any other components here.
        </p>

        {}
        <div className="grid grid-cols-3 gap-6 mt-6">
          <div className="bg-white p-4 shadow rounded">Users: 120</div>
          <div className="bg-white p-4 shadow rounded">Orders: 75</div>
          <div className="bg-white p-4 shadow rounded">Revenue: $5000</div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
