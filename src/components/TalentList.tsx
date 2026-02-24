import { Linkedin, Github, Twitter, Globe } from 'lucide-react';

interface Talent {
    name: string;
    role: string;
    email: string;
    socials: {
        linkedin?: boolean;
        twitter?: boolean;
        github?: boolean;
        website?: boolean;
    };
    details?: {
        rate?: string;
    };
    initial: string;
    color: string;
}

export default function TalentList() {
    const talents: Talent[] = [
        {
            name: 'Bhavin Gala',
            role: 'Marketing Lead...',
            email: 'xyzencrypt0@gmail.com',
            socials: { linkedin: true, twitter: true },
            initial: 'B',
            color: 'bg-blue-500'
        },
        {
            name: 'Jonathan Ho',
            role: 'Alternatives | ...',
            email: '7encrypt89a@gmail.com',
            socials: { linkedin: true, twitter: true, website: true },
            initial: 'J',
            color: 'bg-green-500'
        },
        {
            name: 'Paritosh Gupta',
            role: 'Web3, DeFi | Ol...',
            email: 'pqrencrypts@proton.me',
            socials: { linkedin: true },
            initial: 'P',
            color: 'bg-purple-500'
        },
        {
            name: 'Cole Bartlett',
            role: 'Co-Author of Re...',
            email: '567encrypt8@gmail.com',
            socials: { linkedin: true },
            initial: 'C',
            color: 'bg-yellow-500',
        },
        {
            name: 'Yash Goel',
            role: 'SDE@Microsoft |...',
            email: 'bencryptcde@gmail.com',
            socials: { linkedin: true },
            initial: 'Y',
            color: 'bg-red-500',
        },
        {
            name: 'Nura Ahmad Bello',
            role: 'Web3 Data Analy...',
            email: 'encryptefgh@gmail.com',
            socials: { linkedin: true, twitter: true, website: true },
            initial: 'N',
            color: 'bg-indigo-500',
        },
        {
            name: 'Aleksandar Kalimancevic',
            role: 'Freelance Softw...',
            email: 'encryptuvwx@gmail.com',
            details: { rate: '$60/hr' },
            socials: { linkedin: true, github: true },
            initial: 'A',
            color: 'bg-pink-500',
        },
        {
            name: 'Nikki',
            role: 'Lead Product Ma...',
            email: 'lmnencrypto@gmail.com',
            socials: { linkedin: true },
            initial: 'N',
            color: 'bg-orange-500',
        },
        {
            name: 'Yuvaraj Rajendra',
            role: 'Ph.D | Research...',
            email: '45encrypt67@gmail.com',
            details: { rate: '$59/hr' },
            socials: { linkedin: true },
            initial: 'Y',
            color: 'bg-teal-500',
        },
        {
            name: 'James Sayer',
            role: 'Full Stack Engi...',
            email: '9abencryptc@gmail.com',
            details: { rate: '$70/hr' },
            socials: { github: true, twitter: true },
            initial: 'J',
            color: 'bg-cyan-500',
        }
    ];

    const categories = [
        'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
        'Blockchain Developer', 'Smart Contract Developer', 'Designer'
    ];

    return (
        <div className="bg-black border-t border-gray-800">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row min-h-screen">
                {/* Sidebar Filters */}
                <div className="w-full lg:w-80 border-r border-gray-800 p-6 space-y-8">
                    <div>
                        <div className="flex items-center justify-between text-white font-medium mb-4">
                            <span>Filter by Category</span>
                            <span className="text-gray-500 text-sm">Plus</span>
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-white font-medium bg-gray-900 p-2 rounded">
                                <span>All</span>
                            </div>
                            {categories.map((cat, i) => (
                                <div key={i} className="flex items-center gap-2 text-gray-400 pl-4 py-1 hover:text-white cursor-pointer">
                                    <span className="w-4 border-l border-gray-700 h-4 inline-block -ml-4 mr-2 border-b rounded-bl"></span>
                                    {cat}
                                </div>
                            ))}
                            <div className="text-purple-400 text-sm pl-4 cursor-pointer hover:text-purple-300">Expand 10 more</div>
                        </div>
                    </div>

                    {/* Other Filters Placeholders */}
                    {['Hourly Rate', 'Programming Languages', 'Skills', 'Country', 'City', 'Lists'].map((filter) => (
                        <div key={filter} className="border-t border-gray-800 pt-4">
                            <div className="flex items-center justify-between text-gray-300 font-medium cursor-pointer hover:text-white">
                                <span>Filter by {filter}</span>
                                <span className="text-gray-500 text-sm">Plus</span>
                            </div>
                        </div>
                    ))}

                    <button className="w-full py-2 text-gray-400 border border-gray-700 rounded hover:bg-gray-800 transition-colors text-sm">
                        Clear All Filters
                    </button>
                </div>

                {/* Main Content */}
                <div className="flex-1 bg-black">
                    <div className="p-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                            {/* Search/Header placeholder if needed, maybe just results count */}
                            <div className="text-gray-400 text-sm">28092 Results</div>
                        </div>

                        <div className="bg-gray-900/50 rounded-lg border border-gray-800 overflow-hidden">
                            <table className="w-full text-left">
                                <thead className="bg-gray-900 text-gray-400 text-sm">
                                    <tr>
                                        <th className="px-6 py-3 font-medium">Name</th>
                                        <th className="px-6 py-3 font-medium">Email</th>
                                        <th className="px-6 py-3 font-medium">Socials</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800">
                                    {talents.map((talent, index) => (
                                        <tr key={index} className="hover:bg-gray-800/50 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 ${talent.color} rounded-full flex items-center justify-center text-white font-bold`}>
                                                        {talent.initial}
                                                    </div>
                                                    <div>
                                                        <div className="text-white font-medium">{talent.name}</div>
                                                        <div className="text-gray-400 text-sm">{talent.role}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-gray-300 text-sm">{talent.email}</div>
                                                <div className="text-xs text-gray-500 mt-1">Email</div>
                                                {talent.details && (
                                                    <div className="text-xs text-green-400 mt-1">{talent.details.rate}</div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    {talent.socials.linkedin && <Linkedin className="w-4 h-4 text-gray-400 hover:text-blue-400 cursor-pointer" />}
                                                    {talent.socials.twitter && <Twitter className="w-4 h-4 text-gray-400 hover:text-blue-400 cursor-pointer" />}
                                                    {talent.socials.github && <Github className="w-4 h-4 text-gray-400 hover:text-white cursor-pointer" />}
                                                    {talent.socials.website && <Globe className="w-4 h-4 text-gray-400 hover:text-white cursor-pointer" />}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex items-center justify-center gap-2 mt-6">
                            <button className="px-3 py-1 text-gray-400 hover:text-white disabled:opacity-50">Previous</button>
                            <div className="bg-purple-600 text-white w-8 h-8 flex items-center justify-center rounded">1</div>
                            <div className="text-gray-400 w-8 h-8 flex items-center justify-center hover:text-white border border-transparent hover:border-gray-700 rounded cursor-pointer">2</div>
                            <button className="px-3 py-1 text-gray-400 hover:text-white">Next</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
