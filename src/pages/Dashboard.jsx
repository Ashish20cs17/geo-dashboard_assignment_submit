import { useState, useMemo } from "react";
import { useGeoData } from "../hooks/useGeoData";
import DataTable from "../components/DataTable";
import MapView from "../components/MapView";
import Filters from "../components/Filters";

const Dashboard = () => {
  const { data, loading } = useGeoData();
  const [selectedId, setSelectedId] = useState(null);
  const [status, setStatus] = useState("All");

  const filteredData = useMemo(() => {
    if (status === "All") return data;
    return data.filter(item => item.status === status);
  }, [data, status]);

  return (
    <div className="dashboard">
      <h2>Geo Data Dashboard</h2>

      <Filters value={status} onChange={setStatus} />

      <div className="content">
        <DataTable
          data={filteredData}
          loading={loading}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />

        <MapView
          data={filteredData}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
    </div>
  );
};

export default Dashboard;
