
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./ManageRecruiters.css";

const ManageRecruiters = () => {
  const [recruiters, setRecruiters] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const recruitersPerPage = 5;

  const navigate = useNavigate();

  const fetchRecruiters = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/recruiters");
      setRecruiters(res.data);
    } catch (error) {
      console.error("Error fetching recruiters:", error);
    }
  };

  useEffect(() => {
    fetchRecruiters();
  }, []);

  // Navigate
  const handleVerify = (id) => {
    navigate(`/verify-recruiter/${id}`);
  };

  const handleApprove = async (id) => {
    await axios.put(`http://localhost:5000/api/recruiters/approve/${id}`);
    fetchRecruiters();
  };

  const handleReject = async (id) => {
    await axios.put(`http://localhost:5000/api/recruiters/reject/${id}`);
    fetchRecruiters();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/recruiters/${id}`);
    fetchRecruiters();
  };

  // ✅ FILTER + SEARCH LOGIC
  const filteredRecruiters = recruiters.filter((rec) => {
    const matchSearch =
      rec.companyName.toLowerCase().includes(search.toLowerCase()) ||
      rec.email.toLowerCase().includes(search.toLowerCase());

    const matchFilter = filter === "All" || rec.status === filter;

    return matchSearch && matchFilter;
  });

  // ✅ PAGINATION LOGIC
  const indexOfLast = currentPage * recruitersPerPage;
  const indexOfFirst = indexOfLast - recruitersPerPage;
  const currentRecruiters = filteredRecruiters.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredRecruiters.length / recruitersPerPage);

  return (
    <div className="manage-recruiters">
      <h1>
        <b>🏢 Manage Recruiters / Companies</b>
      </h1>
      <br></br>
      {/* 🔍 SEARCH + FILTER */}
      <div className="top-bar">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Approved">Approved</option>
          <option value="Pending">Pending</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Company Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {currentRecruiters.map((rec) => (
            <tr key={rec._id}>
              <td>{rec.companyName}</td>
              <td>{rec.email}</td>

              <td>
                <span className={`status ${rec.status?.toLowerCase()}`}>
                  {rec.status}
                </span>
              </td>

              <td>
                <button
                  onClick={() => handleVerify(rec._id)}
                  style={{ color: "black" }}
                >
                  Verify ||  View
                </button>

                {/* <button
                  onClick={() => handleApprove(rec._id)}
                  // style={{ background: "green", color: "white" }}
                >
                  Approve
                </button>

                <button
                  onClick={() => handleReject(rec._id)} //background: "orange",
                  style={{ color: "black" }}
                >
                  Reject
                </button>

                <button
                  onClick={() => handleDelete(rec._id)} //background: "red",
                  style={{ color: "black  " }}
                >
                  Delete
                </button> */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 📄 PAGINATION */}
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>

        <span>
          {" "}
          Page {currentPage} of {totalPages}{" "}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ManageRecruiters;
