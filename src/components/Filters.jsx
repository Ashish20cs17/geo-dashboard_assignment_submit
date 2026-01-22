const Filters = ({ value, onChange }) => {
  return (
    <div style={{ marginBottom: 16 }}>
      <label>
        Status:&nbsp;
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="All">All</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
        </select>
      </label>
    </div>
  );
};

export default Filters;
