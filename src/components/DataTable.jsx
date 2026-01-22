import { DataGrid } from "@mui/x-data-grid";

const columns = [
  { field: "projectName", headerName: "Project Name", flex: 1 },
  { field: "latitude", headerName: "Latitude", width: 120 },
  { field: "longitude", headerName: "Longitude", width: 120 },
  { field: "status", headerName: "Status", width: 120 },
  { field: "lastUpdated", headerName: "Last Updated", width: 150 }
];

const DataTable = ({ data, loading, selectedId, onSelect }) => {
  return (
    <div style={{ height: 520 }}>
      <DataGrid
        rows={data}
        columns={columns}
        loading={loading}
        pageSize={50}
        rowsPerPageOptions={[50, 100]}
        onRowClick={(params) => onSelect(params.id)}
        getRowClassName={(params) =>
          params.id === selectedId ? "active-row" : ""
        }
      />
    </div>
  );
};

export default DataTable;
