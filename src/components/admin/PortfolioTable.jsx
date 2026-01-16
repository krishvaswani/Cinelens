const PortfolioTable = ({ data, onEdit, onDelete }) => {
  return (
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-3 text-left">Name</th>
          <th className="p-3 text-left">Last Updated</th>
          <th className="p-3 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id} className="border-t">
            <td className="p-3">{item.id}</td>
            <td className="p-3">
              {item.updatedAt?.toDate().toLocaleDateString()}
            </td>
            <td className="p-3 flex gap-3">
              <button onClick={() => onEdit(item)}>Edit</button>
              <button
                onClick={() => onDelete(item)}
                className="text-red-500"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PortfolioTable;
