import { Check, Info } from 'lucide-react';

export default function TalentPricing() {
    return (
        <div className="bg-black py-16 px-4">
            <div className="max-w-md mx-auto bg-[#6C2BD9] rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-white text-purple-700 text-xs font-bold px-2 py-1 rounded-full uppercase">
                    Spring Sale
                </div>

                <div className="flex items-end gap-2 mb-2">
                    <span className="text-gray-300 line-through text-xl">$99</span>
                    <span className="text-white text-5xl font-bold">$49</span>
                    <span className="text-white text-xl font-medium">USD</span>
                </div>
                <div className="text-white/80 mb-6">per month</div>

                <div className="flex items-start gap-2 text-white/90 text-sm mb-8 bg-white/10 p-3 rounded-lg">
                    <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>+ 10% first year salary (For Full-time Hires Only)</span>
                </div>

                <ul className="space-y-4 mb-8">
                    {[
                        'Web3 focused talent pool of 30,000+',
                        'Remote-first professionals ready to work',
                        'Advanced filtering by skills, experience & more',
                        'Global talent ready to work in your timezone',
                        'Updated daily with new talent profiles'
                    ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-white">
                            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                                <Check className="w-3 h-3 text-white" />
                            </div>
                            <span className="text-sm">{item}</span>
                        </li>
                    ))}
                </ul>

                <div className="bg-white/10 p-1 rounded-lg flex mb-6">
                    <button className="flex-1 bg-white text-purple-700 py-2 rounded font-medium text-sm">Monthly</button>
                    <button className="flex-1 text-white py-2 rounded font-medium text-sm hover:bg-white/5 transition-colors">
                        Yearly <span className="text-xs bg-green-500 text-white px-1.5 py-0.5 rounded ml-1">2 Months Free</span>
                    </button>
                </div>

                <button className="w-full bg-white text-purple-700 font-bold py-4 rounded-lg hover:bg-gray-100 transition-colors">
                    Hire Top Talents Now →
                </button>
            </div>
        </div>
    );
}
