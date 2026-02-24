import { BriefcaseIcon, ArrowRight } from 'lucide-react';

export default function AutoApplyBanner() {
  return (
    <div className="bg-black py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl p-8 flex items-center justify-between" style={{ backgroundColor: '#F54CF2' }}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center flex-shrink-0">
              <BriefcaseIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-2xl mb-1">
                Auto apply to jobs with AI
              </h3>
              <p className="text-white/90 text-base">
                Our AI applies to 350+ jobs weekly while you sleep. Get interviews with zero effort.
              </p>
            </div>
          </div>
          <button className="bg-white text-black font-semibold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors flex items-center gap-2 whitespace-nowrap ml-4">
            Learn More
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
