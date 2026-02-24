import Hero from '../components/Hero';
import EmailSubscription from '../components/EmailSubscription';
import JobFilters from '../components/JobFilters';
import FeaturedJobs from '../components/FeaturedJobs';
import JobList from '../components/JobList';
import AutoApplyBanner from '../components/AutoApplyBanner';
import StatsSection from '../components/StatsSection';
import HireTalentsSection from '../components/HireTalentsSection';
import Web3BlogSection from '../components/Web3BlogSection';
import FAQ from '../components/FAQ';

const Landing = () => {
  return (
    <>
      <Hero />
      <EmailSubscription />
      <JobFilters />
      <FeaturedJobs />
      <JobList />
      <AutoApplyBanner />
      <StatsSection />
      <HireTalentsSection />
      <Web3BlogSection />
      <FAQ />
    </>
  );
};

export default Landing;
