import { useState } from "react";
import "./App.css";

function App() {

  const [assets, setAssets] = useState([
    { id: 1, name: "MacBook Pro", assignedTo: "Tracy Benta", status: "In Use" },
    { id: 2, name: "Dell Monitor", assignedTo: "-", status: "Available" },
    { id: 3, name: "Logitech Mouse", assignedTo: "John Doe", status: "In Use" },
    { id: 4, name: "HP Laptop", assignedTo: "-", status: "Available" },
    { id: 5, name: "Lenovo ThinkPad", assignedTo: "Mary Wanjiku", status: "In Use" }
  ]);

  const [search, setSearch] = useState("");

  const toggleStatus = (id) => {
    const updatedAssets = assets.map(asset =>
      asset.id === id
        ? { ...asset, status: asset.status === "Available" ? "In Use" : "Available" }
        : asset
    );
    setAssets(updatedAssets);
  };

  const filteredAssets = assets.filter(asset =>
    asset.name.toLowerCase().includes(search.toLowerCase()) ||
    asset.assignedTo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>ElimuTech IT Asset Dashboard</h1>

      <input
        type="text"
        placeholder="Search by Item Name or Intern Name..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Asset ID</th>
            <th>Item Name</th>
            <th>Assigned To</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredAssets.map(asset => (
            <tr key={asset.id}>
              <td>{asset.id}</td>
              <td>{asset.name}</td>
              <td>{asset.assignedTo}</td>
              <td>{asset.status}</td>
              <td>
                <button onClick={() => toggleStatus(asset.id)}>
                  Toggle Status
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;