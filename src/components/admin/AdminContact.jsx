import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase"; // adjust path
import * as XLSX from "xlsx";
import { subDays, isAfter, isBefore } from "date-fns";

const AdminContact = () => {
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);

  const [exportType, setExportType] = useState("7");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  /* 🔹 Fetch Firestore Data */
  useEffect(() => {
    const fetchLeads = async () => {
      const q = query(
        collection(db, "contact"),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
      }));

      setLeads(data);
      setFilteredLeads(data);
    };

    fetchLeads();
  }, []);

  /* 🔹 Filter for Export */
  const filterLeadsForExport = () => {
    let filtered = [...leads];
    const now = new Date();

    if (exportType === "7") {
      filtered = filtered.filter((item) =>
        isAfter(item.createdAt, subDays(now, 7))
      );
    }

    if (exportType === "30") {
      filtered = filtered.filter((item) =>
        isAfter(item.createdAt, subDays(now, 30))
      );
    }

    if (exportType === "custom" && startDate && endDate) {
      filtered = filtered.filter(
        (item) =>
          isAfter(item.createdAt, new Date(startDate)) &&
          isBefore(item.createdAt, new Date(endDate))
      );
    }

    return filtered;
  };

  /* 🔹 Export to Excel */
  const exportToExcel = () => {
    const exportData = filterLeadsForExport();

    const worksheet = XLSX.utils.json_to_sheet(
      exportData.map((item) => ({
        Name: item.name,
        Email: item.email,
        Phone: item.phone,
        Occasion: item.occasion,
        Date: item.date,
        Location: item.location,
        Message: item.message,
        CreatedAt: item.createdAt?.toLocaleString(),
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Leads");

    XLSX.writeFile(workbook, "contact-leads.xlsx");
  };

  /* 🔹 Table Columns */
  const columns = [
    { name: "Name", selector: (row) => row.name, sortable: true },
    { name: "Email", selector: (row) => row.email },
    { name: "Phone", selector: (row) => row.phone },
    { name: "Occasion", selector: (row) => row.occasion },
    { name: "Date", selector: (row) => row.date },
    { name: "Location", selector: (row) => row.location },
    {
      name: "Message",
      selector: (row) => row.message,
      grow: 2,
    },
    {
      name: "Created",
      selector: (row) => row.createdAt?.toLocaleDateString(),
      sortable: true,
    },
  ];

  return (
    <div style={{ padding: "24px" }}>
      <h2>Contact Leads</h2>

      {/* 🔹 Export Options */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
        <select
          value={exportType}
          onChange={(e) => setExportType(e.target.value)}
        >
          <option value="7">Last 7 Days</option>
          <option value="30">Last 30 Days</option>
          <option value="custom">Custom Range</option>
        </select>

        {exportType === "custom" && (
          <>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </>
        )}

        <button onClick={exportToExcel}>Export Leads</button>
      </div>

      {/* 🔹 Data Table */}
      <DataTable
        columns={columns}
        data={filteredLeads}
        pagination
        highlightOnHover
        responsive
        striped
      />
    </div>
  );
};

export default AdminContact;
