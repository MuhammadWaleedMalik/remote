import JobFilters from '../components/JobFilters';
import FeaturedJobs from '../components/FeaturedJobs';
import JobList from '../components/JobList';

const Jobs = () => {
  return (
    <div className="pt-8">
      <JobFilters />
      <FeaturedJobs />
      <JobList />
    </div>
  );
};

export default Jobs;
