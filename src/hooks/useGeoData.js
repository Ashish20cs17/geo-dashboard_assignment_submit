import { useEffect, useState } from "react";
import { fetchProjects } from "../api/geoApi";

export const useGeoData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const res = await fetchProjects();
    setData(res);
    setLoading(false);
  };

  return { data, loading };
};
