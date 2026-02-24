import { Globe, Eye, Mail, MessageSquare } from 'lucide-react';

export default function PostJobStats() {
    const stats = [
        {
            icon: <Globe className="w-6 h-6 text-purple-400" />,
            value: "33,000+",
            label: "Monthly Visitors"
        },
        {
            icon: <Eye className="w-6 h-6 text-purple-400" />,
            value: "100,800+",
            label: "Monthly Page Views"
        },
        {
            icon: <Mail className="w-6 h-6 text-purple-400" />,
            value: "20,500+",
            label: "Newsletter Subscribers"
        },
        {
            icon: <MessageSquare className="w-6 h-6 text-purple-400" />,
            value: "4,200+",
            label: "in Telegram"
        }
    ];

    return (
        <div className="text-center py-12 px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Post a Job
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
                Remote3 is the #1 remote web3 job listing platform. We help you reach 50K+ remote web3 job seekers per month.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-16">
                {stats.map((stat, index) => (
                    <div key={index} className="flex flex-col items-center">
                        <div className="bg-gray-900 p-4 rounded-full mb-3">
                            {stat.icon}
                        </div>
                        <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                        <div className="text-sm text-gray-500">{stat.label}</div>
                    </div>
                ))}
            </div>

            <div className="text-sm text-gray-500 mb-12">
                + Distributed on Google for Jobs recruitment network within seconds
            </div>

            <div className="mb-16">
                <h3 className="text-gray-400 font-medium mb-6">Trusted by leading web3 startups</h3>
                <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Placeholder for company logos */}
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="h-8 w-24 bg-gray-800/50 rounded flex items-center justify-center text-xs text-gray-600">Logo {i}</div>
                    ))}
                </div>
            </div>
        </div>
    );
}
