import { useEffect, useState } from "react";
import axios from "axios";

const Leads = () => {

  const API_URL = "https://future-fs-02-rpj3.onrender.com/api/leads";

  // Leads State
  const [leads, setLeads] = useState([]);

  // Modal State
  const [showModal, setShowModal] = useState(false);

  // Search State
  const [searchTerm, setSearchTerm] = useState("");

  // Filter State
  const [filterStatus, setFilterStatus] = useState("All");

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    source: "",
    status: "New",
    notes: "",
  });

  /* -----------------------------
     FETCH LEADS
  ----------------------------- */

  const fetchLeads = async () => {

    try {

      const response = await axios.get(API_URL);

      setLeads(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {
    fetchLeads();
  }, []);

  /* -----------------------------
     HANDLE INPUT
  ----------------------------- */

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  /* -----------------------------
     ADD LEAD
  ----------------------------- */

  const addLead = async () => {

    try {

      await axios.post(API_URL, formData);

      fetchLeads();

      setFormData({
        name: "",
        email: "",
        source: "",
        status: "New",
        notes: "",
      });

      setShowModal(false);

    } catch (error) {

      console.log(error);

    }

  };

  /* -----------------------------
     DELETE LEAD
  ----------------------------- */

  const deleteLead = async (id) => {

    try {

      await axios.delete(`${API_URL}/${id}`);

      fetchLeads();

    } catch (error) {

      console.log(error);

    }

  };

  /* -----------------------------
     UPDATE STATUS
  ----------------------------- */

  const updateStatus = async (lead) => {

    let newStatus = "New";

    if (lead.status === "New") {
      newStatus = "Contacted";
    } else if (lead.status === "Contacted") {
      newStatus = "Converted";
    }

    try {

      await axios.put(`${API_URL}/${lead._id}`, {
        ...lead,
        status: newStatus,
      });

      fetchLeads();

    } catch (error) {

      console.log(error);

    }

  };

  /* -----------------------------
     SEARCH + FILTER
  ----------------------------- */

  const filteredLeads = leads.filter((lead) => {

    const matchesSearch =
      lead.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||

      lead.email
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "All" ||
      lead.status === filterStatus;

    return matchesSearch && matchesStatus;

  });

  // Dashboard Stats
  const totalLeads = leads.length;

  const newLeads =
    leads.filter((lead) =>
      lead.status === "New"
    ).length;

  const contactedLeads =
    leads.filter((lead) =>
      lead.status === "Contacted"
    ).length;

  const convertedLeads =
    leads.filter((lead) =>
      lead.status === "Converted"
    ).length;

  return (
    <div className="p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold text-white">
          Leads Management
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold hover:bg-cyan-300 transition"
        >
          + Add Lead
        </button>

      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
          <h2 className="text-gray-400 text-lg">
            Total Leads
          </h2>
          <p className="text-4xl font-bold text-cyan-400 mt-3">
            {totalLeads}
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
          <h2 className="text-gray-400 text-lg">
            New Leads
          </h2>
          <p className="text-4xl font-bold text-blue-400 mt-3">
            {newLeads}
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
          <h2 className="text-gray-400 text-lg">
            Contacted
          </h2>
          <p className="text-4xl font-bold text-yellow-400 mt-3">
            {contactedLeads}
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
          <h2 className="text-gray-400 text-lg">
            Converted
          </h2>
          <p className="text-4xl font-bold text-green-400 mt-3">
            {convertedLeads}
          </p>
        </div>

      </div>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">

        <input
          type="text"
          placeholder="Search leads..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          className="flex-1 p-4 rounded-xl bg-gray-900 border border-gray-700 text-white"
        />

        <select
          value={filterStatus}
          onChange={(e) =>
            setFilterStatus(e.target.value)
          }
          className="p-4 rounded-xl bg-gray-900 border border-gray-700 text-white"
        >
          <option>All</option>
          <option>New</option>
          <option>Contacted</option>
          <option>Converted</option>
        </select>

      </div>

      {/* Table */}
      <div className="overflow-x-auto">

        <table className="w-full bg-gray-900 rounded-2xl overflow-hidden">

          <thead className="bg-gray-800 text-gray-300">

            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Source</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Notes</th>
              <th className="p-4 text-left">Actions</th>
            </tr>

          </thead>

          <tbody>

            {filteredLeads.map((lead) => (

              <tr
                key={lead._id}
                className="border-b border-gray-800 hover:bg-gray-800 transition"
              >

                <td className="p-4 text-white">
                  {lead.name}
                </td>

                <td className="p-4 text-gray-300">
                  {lead.email}
                </td>

                <td className="p-4 text-gray-300">
                  {lead.source}
                </td>

                <td className="p-4">

                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold
                    ${
                      lead.status === "New"
                        ? "bg-blue-500/20 text-blue-400"
                        : lead.status === "Contacted"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-green-500/20 text-green-400"
                    }`}
                  >
                    {lead.status}
                  </span>

                </td>

                <td className="p-4 text-gray-300">
                  {lead.notes}
                </td>

                {/* Actions */}
                <td className="p-4 flex gap-3">

                  <button
                    onClick={() =>
                      updateStatus(lead)
                    }
                    className="bg-yellow-500 text-black px-4 py-2 rounded-lg text-sm font-semibold"
                  >
                    Update
                  </button>

                  <button
                    onClick={() =>
                      deleteLead(lead._id)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* Modal */}
      {showModal && (

        <div className="fixed inset-0 bg-black/70 flex justify-center items-center">

          <div className="bg-gray-900 p-8 rounded-2xl w-full max-w-lg">

            <h2 className="text-3xl font-bold text-white mb-6">
              Add New Lead
            </h2>

            <div className="space-y-5">

              <input
                type="text"
                name="name"
                placeholder="Lead Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black border border-gray-700 text-white"
              />

              <input
                type="email"
                name="email"
                placeholder="Lead Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black border border-gray-700 text-white"
              />

              <input
                type="text"
                name="source"
                placeholder="Lead Source"
                value={formData.source}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black border border-gray-700 text-white"
              />

              <textarea
                name="notes"
                placeholder="Add Notes / Follow-up"
                value={formData.notes}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black border border-gray-700 text-white"
              ></textarea>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-black border border-gray-700 text-white"
              >
                <option>New</option>
                <option>Contacted</option>
                <option>Converted</option>
              </select>

              <div className="flex gap-4">

                <button
                  onClick={addLead}
                  className="bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold w-full"
                >
                  Save Lead
                </button>

                <button
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="bg-red-500 text-white px-6 py-3 rounded-xl font-semibold w-full"
                >
                  Cancel
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default Leads;