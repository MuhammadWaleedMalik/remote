import { Search, Globe, UserCheck, RefreshCw, ListPlus } from 'lucide-react';

export default function TalentFeatures() {
    const features = [
        {
            icon: <Search className="w-6 h-6 text-purple-400" />,
            title: "Web3 Focused Talent",
            desc: "Access candidates specifically interested in and experienced with blockchain and web3 technologies."
        },
        {
            icon: <UserCheck className="w-6 h-6 text-purple-400" />,
            title: "Remote-First",
            desc: "Connect with talent who are ready and equipped for remote work in the blockchain industry."
        },
        {
            icon: <Globe className="w-6 h-6 text-purple-400" />,
            title: "Global Talent Pool",
            desc: "Access top remote blockchain talent from around the world, ready to work in your timezone."
        },
        {
            icon: <RefreshCw className="w-6 h-6 text-purple-400" />,
            title: "Regular Updates",
            desc: "Our database is refreshed daily with new talents joining our platform."
        },
        {
            icon: <Filter className="w-6 h-6 text-purple-400" />,
            title: "Advanced Filtering",
            desc: "Filter by role, skills, experience level, timezone, salary expectations, and availability to find the perfect match."
        },
        {
            icon: <ListPlus className="w-6 h-6 text-purple-400" />,
            title: "Add to Lists",
            desc: "Create custom talent lists, add candidates to lists, filter by profiles in the list or exclude them."
        }
    ];

    return (
        <div className="bg-black py-20 px-4 border-t border-gray-900">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-white text-center mb-12 max-w-2xl mx-auto">
                    Hire Top Web3 Developers, Designers, Community Managers, Solidity, Ethereum, Solana Developers etc. from a pool of <span className="text-pink-500">30,000+</span> Talents
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 hover:border-gray-700 transition-colors">
                            <div className="bg-purple-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Helper component for icon
function Filter(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
    );
}
