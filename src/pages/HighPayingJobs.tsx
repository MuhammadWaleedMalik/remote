import HighPayingJobList from '../components/HighPayingJobList';
import JobFilters from '../components/JobFilters';

const HighPayingJobs = () => {
    return (
        <div className="min-h-screen bg-black pt-8">
            <div className="max-w-6xl mx-auto px-4">
                <h1 className="text-3xl font-bold text-white mb-2">Top Web3 Job List - 57 High Paying Jobs in Sep 2025</h1>
                <p className="text-gray-400 mb-6">Explore the top web3 job list in Sep 2025 and find high-paying career opportunities in web3, blockchain, smart contracts, DeFi, NFTs, and crypto.</p>

                <div className="relative mb-6">
                    <input
                        type="text"
                        placeholder="Search for jobs"
                        className="w-full bg-gray-900 border border-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-gray-600"
                    />
                </div>
            </div>
            <JobFilters />
            <HighPayingJobList />
        </div>
    );
};

export default HighPayingJobs;
