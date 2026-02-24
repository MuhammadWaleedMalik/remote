import { Mail } from 'lucide-react';

export default function EmailSubscription() {
  return (
    <div className="bg-black py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-3xl p-8 md:p-12 text-center" style={{ backgroundColor: '#8339F9' }}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Find a high paying web3 job
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Enjoy remote work, better work-life balance, and top salaries in the blockchain industry.
          </p>

          <div className="max-w-2xl mx-auto">
            <div className="bg-black/80 backdrop-blur rounded-2xl p-1 mb-4">
              <div className="flex items-center px-4 py-3">
                <Mail className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none"
                />
              </div>
            </div>

            <button className="w-full bg-white text-black font-semibold py-4 rounded-2xl hover:bg-gray-100 transition-colors">
              Subscribe for Free →
            </button>

            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-purple-600"></div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 border-2 border-purple-600"></div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-red-400 border-2 border-purple-600"></div>
              </div>
              <p className="text-white/90 text-sm">
                Join 20,000+ people getting web3 job alerts every day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
