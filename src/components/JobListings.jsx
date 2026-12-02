import JobListing from "./JobListing";
import { useState, useEffect } from "react";
import Spinner from "./Spinner";

const JobListings = ({ isHome = false }) => {
  // const jobLisitings = isHome ? jobs.slice(0,3) : jobs;
  // const apiUrl = isHome ? "/api/jobs?_page=1&_per_page=3" : "/api/jobs";
  // const [jobs, setJobs] = useState([]);
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const fetchJobs = async () => {
  //     try {
  //       const res = await fetch(apiUrl);
  //       console.log(res);
  //       const json = await res.json();
  //       const data = json.data ?? json;
  //       setJobs(data);
  //     } catch (error) {
  //       console.log("Error fetching data", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchJobs();
  // }, []);

  const apiUrl = isHome
  ? `${import.meta.env.VITE_API_URL}/jobs?_page=1&_per_page=3`
  : `${import.meta.env.VITE_API_URL}/jobs`;
  console.log(apiUrl);
const [jobs, setJobs] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchJobs = async () => {
    try {
      const res = await fetch(apiUrl);

      if (!res.ok) {
        throw new Error("Failed to fetch jobs");
      }

      const json = await res.json();
      const data = json.data ?? json;

      setJobs(data);
    } catch (error) {
      console.log("Error fetching data", error);
    } finally {
      setLoading(false);
    }
  };

  fetchJobs();
}, []);
  return (
    <>
      <section className="bg-blue-50 px-4 py-10">
        <div className="container-xl lg:container m-auto">
          <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
            {isHome ? "Recent Jobs" : "Browse Jobs"}
          </h2>

          {loading ? (
            <Spinner loading={loading} />
          ) : (
            <div className="grid grid-cols-1  md:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <JobListing key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default JobListings;
