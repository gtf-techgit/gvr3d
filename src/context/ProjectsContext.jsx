
"use client"
import { createContext, useState, useEffect } from "react";
import axios from "axios"; // Import Axios

export const ProjectsContext = createContext();

const ProjectsProvider = ({ children }) => {
  const [projects, setProjects] = useState(null); // State to store blog data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state
  const [specificationData, setSpecificationData] = useState(null);

  useEffect(() => {
    axios.get(`https://gvr.websitedesigningcompany.co.in/api/project?category=residential-properties-ncr`)
      .then((response) => {
        // console.log("API Response:", response);
        setProjects(response.data?.data.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  return (
    <ProjectsContext.Provider value={{ projects, loading, error, setSpecificationData, specificationData }}>
      {children}
    </ProjectsContext.Provider>
  );
};

export default ProjectsProvider;
