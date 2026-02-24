import { useEffect, useState } from 'react';
import { ArrowRight, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

export default function FeaturedJobs() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      const res = await api.getJobs();
      if (res.success) {
        setJobs(res.data.slice(0, 4)); // Show top 4
      }
      setLoading(false);
    };
    fetchJobs();
  }, []);

  return (
    <section className="py-12 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">Featured Jobs</h2>
          <Link to="/jobs" className="text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-2">
            View all jobs
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="text-gray-400 text-center py-10">Loading opportunities...</div>
        ) : jobs.length === 0 ? (
          <div className="text-gray-400 text-center py-10">No jobs found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <div
                key={job._id || job.id}
                className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-purple-500/50 transition-all group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className="bg-purple-600/20 p-3 rounded-xl">
                      <Briefcase className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg mb-1">{job.title}</h3>
                      <p className="text-gray-400 text-sm mb-4">{job.company}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-gray-800 text-gray-300 text-xs rounded-full">
                          {job.location}
                        </span>
                        <span className="px-3 py-1 bg-gray-800 text-gray-300 text-xs rounded-full">
                          {job.salary}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Link
                    to={`/jobs/${job._id || job.id}`}
                    className="p-2 bg-gray-800 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
