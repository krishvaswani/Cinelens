import React, { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { ref, deleteObject } from "firebase/storage";
import { db, storage } from "../../firebase";
import PortfolioModal from "./PortfolioModal";
import PortfolioTable from "./PortfolioTable";

const AdminPortfolio = () => {
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [portfolios, setPortfolios] = useState([]);

  const fetchPortfolios = async () => {
    const snap = await getDocs(collection(db, "portfolio"));
    setPortfolios(
      snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))
    );
  };

  useEffect(() => {
    fetchPortfolios();
  }, []);

  const handleDelete = async (item) => {
    if (!window.confirm("Delete this portfolio?")) return;

    // delete storage files
    for (let url of [...item.images, ...item.videos]) {
      const fileRef = ref(storage, url);
      await deleteObject(fileRef).catch(() => {});
    }

    await deleteDoc(doc(db, "portfolio", item.id));
    fetchPortfolios();
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex justify-end mb-6">
        <button
          onClick={() => {
            setEditData(null);
            setOpen(true);
          }}
          className="bg-[#443622] text-white px-6 py-2 rounded-lg"
        >
          Add Portfolio
        </button>
      </div>

      {/* Table */}
      <PortfolioTable
        data={portfolios}
        onEdit={(item) => {
          setEditData(item);
          setOpen(true);
        }}
        onDelete={handleDelete}
      />

      {/* Modal */}
      {open && (
        <PortfolioModal
          close={() => setOpen(false)}
          refresh={fetchPortfolios}
          editData={editData}
        />
      )}
    </div>
  );
};

export default AdminPortfolio;
