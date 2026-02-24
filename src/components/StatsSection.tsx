import { Users, Eye, Mail, Send } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    {
      icon: Users,
      count: '33,000+',
      label: 'Visitors/mo',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Eye,
      count: '100,800+',
      label: 'Page Views/mo',
      color: 'from-blue-500 to-purple-500'
    },
    {
      icon: Mail,
      count: '20,500+',
      label: 'Newsletter Subscribers',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Send,
      count: '5,300+',
      label: 'in Telegram',
      color: 'from-blue-400 to-cyan-400'
    }
  ];

  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Reach 50,000+ Web3 Job Seekers
        </h2>
        <p className="text-gray-600 text-lg mb-12 max-w-3xl mx-auto">
          Post remote web3 job and reach 50,000+ remote job seekers in web3 from all over the world every month.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.count}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <button className="bg-purple-600 text-white font-semibold px-8 py-4 rounded-xl hover:bg-purple-700 transition-colors text-lg mb-4">
          Post a Web3 Job →
        </button>
        <p className="text-gray-500 text-sm">
          Remote3 is the #1 web3 job listing platform
        </p>
      </div>
    </div>
  );
}
