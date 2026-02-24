export default function InternshipFilters() {
    const filters = [
        'Search',
        'Frontend',
        'Backend',
        'Full Stack',
        'Blockchain',
        'Solidity',
        'Rust',
        'Defi',
        'Engineer',
        'Smart Contract',
        'NFT',
        'Design',
        'Sales & Marketing',
        'Product',
        'Customer Support',
        'InfoSec',
        'Management & Finance',
        'No-Code',
        'DevOps',
        'Crypto',
        'Solana',
        'Ethereum',
        'Community Manager',
        'Writer',
        'Non-Tech'
    ];

    return (
        <div className="bg-black py-6 px-4">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-white mb-2">Web3 Internships ✌</h1>
                <p className="text-gray-400 mb-6">Find web3 internships at companies working on the decentralized future of the internet.</p>

                <div className="relative mb-6">
                    <input
                        type="text"
                        placeholder="Search for jobs"
                        className="w-full bg-gray-900 border border-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-gray-600"
                    />
                </div>

                <div className="flex flex-wrap gap-2">
                    {filters.map((filter, index) => (
                        <button
                            key={index}
                            className={`px-4 py-2 rounded-lg text-sm transition-colors ${index === 0
                                    ? 'bg-gray-800 text-white' // "Search" button style
                                    : 'bg-gray-900 text-gray-300 hover:bg-gray-800 border border-gray-800'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
