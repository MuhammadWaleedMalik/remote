export default function TalentHero() {
    return (
        <div className="bg-black text-center pt-16 pb-12 px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 max-w-4xl mx-auto leading-tight">
                Hire <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">30,000+</span> Top Blockchain Developers,
                <br />
                Designers, Community Managers, etc.
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-8">
                Hire directly from a pool of 30,000+ top remote web3 developers, designers, community managers, solidity, ethereum, solana developers etc. waiting for their next role.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <button className="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors w-full sm:w-auto">
                    Hire Top Developers →
                </button>
                <button className="bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors w-full sm:w-auto">
                    Join as Talent
                </button>
            </div>

            <div className="flex items-center justify-center gap-4">
                <div className="flex -space-x-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-gray-700"></div>
                    ))}
                </div>
                <div className="flex flex-col items-start">
                    <div className="flex text-yellow-500">
                        {'★'.repeat(5)}
                    </div>
                    <span className="text-gray-400 text-sm opacity-55">+30,000+ More</span>
                </div>
            </div>
        </div>
    );
}
