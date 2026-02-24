export default function JobFilters() {
  const filters = [
    'All Jobs',
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Blockchain Developer',
    'Smart Contract Developer',
    'Designer',
    'Sales & Marketing',
    'Product Manager',
    'Customer Support',
    'InfoSec Engineer',
    'Management & Finance',
    'No-Code Developer',
    'DevOps Engineer',
    'Community Manager',
    'Writer',
    'Non-Tech'
  ];

  return (
    <div className="bg-black py-6 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap gap-3">
          {filters.map((filter, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                index === 0
                  ? 'bg-purple-600 text-white'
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
