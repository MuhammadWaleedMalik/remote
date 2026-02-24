import { MapPin, DollarSign, Clock } from 'lucide-react';

interface Job {
    company: string;
    logo: string;
    title: string;
    type: string;
    location: string;
    salary: string;
    posted: string;
    isSponsored?: boolean;
    link?: string;
    description?: string;
}

export default function HighPayingJobList() {
    const jobs: Job[] = [
        {
            company: 'Metana',
            logo: 'M',
            title: 'Web3 Solidity Bootcamp - Job Guaranteed 💯',
            type: 'Bootcamp',
            location: 'Online',
            salary: '', // Sponsored usually doesn't show salary
            posted: 'Sponsored',
            isSponsored: true,
            description: 'Learn job-ready web3 skills on your schedule with 1-on-1 support & get a job, or your money back.',
            link: 'Bootcamp Info →'
        },
        {
            company: 'Super Protocol',
            logo: 'S',
            title: 'Super Hackathon with $20,000 USDT Prize Pool',
            type: 'Hackathon',
            location: 'Online',
            salary: '',
            posted: 'Sponsored',
            isSponsored: true,
            description: 'Migrate open-source dApps that use Chainlink data feeds to opBNB, integrate confidential oracle feeds, and generate transactions at scale',
            link: 'Apply Now →'
        },
        {
            company: 'Thesis',
            logo: 'T',
            title: 'People Operations Partner',
            type: 'Full-Time',
            location: 'Remote in the U.S. - Eastern Timezone',
            salary: 'USD 130k - 155k per year',
            posted: '4 months ago'
        },
        {
            company: 'Momentum',
            logo: 'M',
            title: 'Head of Operations',
            type: 'Full-Time',
            location: 'Worldwide',
            salary: 'USD 80k - 120k per year',
            posted: '5 months ago'
        },
        {
            company: 'Privy',
            logo: 'P',
            title: 'Staff Fullstack Engineer, Privy',
            type: 'Full-Time',
            location: 'New York',
            salary: 'USD 224k - 336k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Coinbase',
            logo: 'C',
            title: 'Software Engineer, Backend (Developer - x402)',
            type: 'Full-Time',
            location: 'USA',
            salary: 'USD 186.065k - 218.9k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Wynd Labs',
            logo: 'W',
            title: 'Smart Contract Engineer - SVM (X Hiring)',
            type: 'Full-Time',
            location: 'Worldwide',
            salary: 'USD 150k - 230k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'MLabs',
            logo: 'M',
            title: 'Web3 DevOps and Infrastructure Engineer',
            type: 'Full-Time',
            location: 'US, South America, Canada',
            salary: 'USD 170k - 200k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Anza',
            logo: 'A',
            title: 'Software Engineer, Onchain Data',
            type: 'Full-Time',
            location: 'Worldwide',
            salary: 'USD 150k - 275k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Pinata',
            logo: 'P',
            title: 'Account Executive',
            type: 'Full-Time',
            location: 'Worldwide',
            salary: 'USD 125k - 250k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'MLabs',
            logo: 'M',
            title: 'Platform Engineer',
            type: 'Full-Time',
            location: 'London, New York City',
            salary: 'USD 250k - 300k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Coinbase',
            logo: 'C',
            title: 'Senior Staff Software Engineer, Backend (Platform - Risk)',
            type: 'Full-Time',
            location: 'Canada',
            salary: 'USD 260.1k - 260.1k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Coinbase',
            logo: 'C',
            title: 'Senior Engineering Manager - Finhub (Platform)',
            type: 'Full-Time',
            location: 'USA',
            salary: 'USD 253.895k - 298.7k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'MLabs',
            logo: 'M',
            title: 'Software Engineer - Fullstack (Web3 dApp Development)',
            type: 'Full-Time',
            location: 'Worldwide',
            salary: 'USD 200k - 300k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Magic Eden',
            logo: 'M',
            title: 'Product Management Lead - iGaming',
            type: 'Full-Time',
            location: 'Worldwide',
            salary: 'USD 215k - 300k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'MLabs',
            logo: 'M',
            title: 'Blockchain Engineer',
            type: 'Full-Time',
            location: 'New York, San Francisco',
            salary: 'USD 200k - 400k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'MLabs',
            logo: 'M',
            title: 'Backend Engineer - Indexing',
            type: 'Full-Time',
            location: 'London, New York City',
            salary: 'USD 250k - 300k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Director of Product',
            logo: 'D',
            title: 'Director of Product, Crypto',
            type: 'Full-Time',
            location: 'Worldwide',
            salary: 'USD 250k - 330k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Relay',
            logo: 'R',
            title: 'Senior Data Engineer',
            type: 'Full-Time',
            location: 'Worldwide',
            salary: 'USD 200k - 250k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Visa',
            logo: 'V',
            title: 'Visa Lead Software Engineer - Crypto Program',
            type: 'Full-Time',
            location: 'United States',
            salary: 'USD 192.3k - 278.8k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'OleOle',
            logo: 'O',
            title: 'OleOle CFO possible Co-Founder',
            type: 'Full-Time',
            location: 'Worldwide',
            salary: 'USD 400k - 400k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Visa',
            logo: 'V',
            title: 'Visa Director, Software Engineering (Crypto Program)',
            type: 'Full-Time',
            location: 'United States',
            salary: 'USD 186.8k - 271.1k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Binance.US',
            logo: 'B',
            title: 'Senior Software Engineer, Blockchain',
            type: 'Full-Time',
            location: 'Worldwide',
            salary: 'USD 200k - 220k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Blackbird Labs Inc',
            logo: 'B',
            title: 'Senior Backend Engineer, Blockchain - New York, NY',
            type: 'Full-Time',
            location: 'New York, NY',
            salary: 'USD 180k - 220k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Unto Labs',
            logo: 'U',
            title: 'Systems Engineer',
            type: 'Full-Time',
            location: 'Worldwide',
            salary: 'USD 180k - 250k per year',
            posted: 'about 1 month ago'
        },
        {
            company: 'Category Labs',
            logo: 'C',
            title: 'Software Engineer',
            type: 'Full-Time',
            location: 'New York',
            salary: 'USD 200k - 200k per year',
            posted: 'about 1 month ago'
        }
    ];

    return (
        <div className="bg-black py-6 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="bg-gray-950 rounded-xl border border-gray-800 p-6">
                    <div className="space-y-4">
                        {jobs.map((job, index) => (
                            <div
                                key={index}
                                className={`border rounded-lg p-4 transition-colors cursor-pointer ${job.isSponsored
                                        ? 'bg-black border-none'
                                        : 'bg-black border-gray-800 hover:border-gray-700'
                                    }`}
                            >
                                {job.isSponsored ? (
                                    // Sponsored Card Style
                                    <div className={`p-4 rounded-lg ${job.company === 'Metana' ? 'bg-[#D1F349]' : 'bg-[#00E599]'}`}>
                                        <div className="flex items-start justify-between">
                                            <div className="flex gap-4">
                                                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-xl font-bold text-black">
                                                    {job.logo}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-black">{job.company} <span className="text-xs opacity-75">(Sponsored)</span></div>
                                                    <div className="font-bold text-black text-lg">{job.title}</div>
                                                    <div className="text-black text-sm mt-1">{job.description}</div>
                                                </div>
                                            </div>
                                            <button className="bg-white text-black px-4 py-1.5 rounded-full font-medium text-sm whitespace-nowrap">
                                                {job.link}
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    // Standard Card Style
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-start gap-4 flex-1">
                                            <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                                                {job.logo}
                                            </div>
                                            <div className="flex-1">
                                                <div className="text-gray-400 text-sm mb-1">{job.company}</div>
                                                <h3 className="text-white font-semibold text-lg mb-2">{job.title}</h3>
                                                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                                                    <span className="flex items-center gap-1">
                                                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                                        {job.type}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <MapPin className="w-4 h-4" />
                                                        {job.location}
                                                    </span>
                                                    {job.salary && (
                                                        <span className="flex items-center gap-1">
                                                            <DollarSign className="w-4 h-4" />
                                                            {job.salary}
                                                        </span>
                                                    )}
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="w-4 h-4" />
                                                        {job.posted}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
