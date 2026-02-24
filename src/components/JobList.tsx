import { MapPin, DollarSign, Users, Eye } from 'lucide-react';

interface Job {
  company: string;
  logo: string;
  title: string;
  type: string;
  location: string;
  salary: string;
  applicants: number;
  views: number;
}

export default function JobList() {
  const jobs: Job[] = [
    {
      company: 'Thesis',
      logo: '✱',
      title: 'People Operations Partner',
      type: 'Full-Time',
      location: 'Remote in the U.S. - Eastern ...',
      salary: 'USD 130k - 155k per year',
      applicants: 168,
      views: 3132
    },
    {
      company: 'Momentum',
      logo: 'M',
      title: 'Head of Operations',
      type: 'Full-Time',
      location: 'Worldwide',
      salary: 'USD 80k - 120k per year',
      applicants: 321,
      views: 4398
    },
    {
      company: 'Unlimit.pro',
      logo: '◉',
      title: 'Talent Acquisition Manager',
      type: 'Contract',
      location: 'Worldwide',
      salary: 'USD 8k - 10k per year',
      applicants: 2,
      views: 49
    },
    {
      company: 'Bitrefill',
      logo: 'B',
      title: 'Web3 Product Manager',
      type: 'Full-Time',
      location: 'Worldwide',
      salary: '',
      applicants: 32,
      views: 275
    },
    {
      company: 'Kernel DAO',
      logo: 'K',
      title: 'Growth Marketing Lead',
      type: 'Full-Time',
      location: 'India',
      salary: 'USD 40k - 50k per year',
      applicants: 32,
      views: 391
    },
    {
      company: 'Ton Foundation',
      logo: 'T',
      title: 'Lead Technical Writer',
      type: 'Full-Time',
      location: 'Worldwide',
      salary: '',
      applicants: 76,
      views: 444
    }
  ];

  return (
    <div className="bg-black py-6 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gray-950 rounded-xl border border-gray-800 p-6">
          <div className="h-96 overflow-y-auto space-y-4 pr-4">
            {jobs.map((job, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 rounded-lg p-4 hover:border-gray-700 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                      {job.logo}
                    </div>
                    <div className="flex-1">
                      <div className="text-gray-400 text-sm mb-1">{job.company}</div>
                      <h3 className="text-white font-semibold text-lg mb-2">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          {job.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </span>
                        {job.salary && (
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {job.salary}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {job.applicants} Applicants
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {job.views} Views
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
