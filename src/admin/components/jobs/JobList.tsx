import { useEffect, useState } from 'react';
import { Trash2, Briefcase, Mail, MapPin, DollarSign } from 'lucide-react';
import { Job } from '../../types';
import { api } from '../../../services/api';
import { useNotification } from '../../../context/NotificationContext';


interface JobListProps {
  onJobDeleted: () => void;
}

export default function JobList({ onJobDeleted }: JobListProps) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const { showNotification } = useNotification();

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      const res = await api.getJobs();
      if (res.success) {
        setJobs(res.data);
      } else {
        showNotification("Failed to fetch jobs", "error");
      }
      setLoading(false);
    };
    fetchJobs();
  }, []);

  const deleteJob = async (id: string) => {
    if (!confirm('Are you sure you want to delete this job?')) return;

    const res = await api.deleteJob(id);
    if (res.success) {
      setJobs(jobs.filter((job) => job._id !== id));
      onJobDeleted();
      showNotification("Job deleted successfully", "success");
    } else {
      showNotification("Failed to delete job", "error");
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="animate-pulse flex space-x-4">
          <div className="flex-1 space-y-4 py-1">
            <div className="h-4 bg-slate-200 rounded w-3/4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-slate-200 rounded"></div>
              <div className="h-4 bg-slate-200 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">Job Title</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">Company</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">Location</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">Salary</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900">Posted</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {jobs.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-slate-500">
                  No jobs found. Add your first job!
                </td>
              </tr>
            ) : (
              jobs.map((job) => (
                <tr key={job._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mr-3">
                        <Briefcase className="w-5 h-5 text-slate-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-900">{job.title}</div>
                        <div className="text-sm text-slate-500 truncate max-w-xs">{job.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {job.company}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    <div className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {job.location}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    <div className="flex items-center text-green-600 font-medium">
                      <DollarSign className="w-3 h-3 mr-1" />
                      {job.salary}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(job.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => deleteJob(job._id)}
                      className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
