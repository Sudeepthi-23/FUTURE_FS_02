const Dashboard = () => {
  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold text-white mb-8">
        CRM Dashboard
      </h1>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-gray-900 p-6 rounded-2xl">
          <h2 className="text-gray-400 text-lg">
            Total Leads
          </h2>

          <p className="text-4xl font-bold text-cyan-400 mt-4">
            24
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl">
          <h2 className="text-gray-400 text-lg">
            Contacted
          </h2>

          <p className="text-4xl font-bold text-yellow-400 mt-4">
            10
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl">
          <h2 className="text-gray-400 text-lg">
            Converted
          </h2>

          <p className="text-4xl font-bold text-green-400 mt-4">
            6
          </p>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;