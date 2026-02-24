import { ArrowRight } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  image: string;
  readTime: number;
  date: string;
}

export default function Web3BlogSection() {
  const blogs: BlogPost[] = [
    {
      id: 1,
      title: 'How to Find a Entry-Level Cryptocurrency Job?',
      image: 'https://s3.amazonaws.com/appforest_uf/f1644857831974x114175489919462460/How%20to%20Find%20a%20Entry-Level%20Cryptocurrency%20Job.jpg',
      readTime: 6,
      date: 'Jan 23, 2022'
    },
    {
      id: 2,
      title: 'How to find Solidity Jobs and Get Hired?',
      image: 'https://images.pexels.com/photos/28365/pexels-photo-28365.jpg',
      readTime: 5,
      date: 'Jan 29, 2022'
    },
    {
      id: 3,
      title: 'Complete Web3 Developer Roadmap - 2025',
      image: 'https://ojpncdvueyetebptprsv.supabase.co/storage/v1/object/public/dump//Complete%20Web3%20Developer%20Roadmap%20-%202025.webp',
      readTime: 10,
      date: 'Feb 14, 2022'
    },
    {
      id: 4,
      title: 'How to Find and Join a DAO?',
      image: 'https://images.pexels.com/photos/8566863/pexels-photo-8566863.jpeg',
      readTime: 5,
      date: 'Mar 7, 2022'
    },
    {
      id: 5,
      title: 'Top 10 Programming Languages to Write Smart Contract',
      image: 'https://s3.amazonaws.com/appforest_uf/f1648551477254x615301553169088100/Top%2010%20Programming%20Languages%20to%20Write%20Smart%20Contract.jpg',
      readTime: 15,
      date: 'Mar 29, 2022'
    },
    {
      id: 6,
      title: 'Web3 Developer Salary in 2024',
      image: 'https://s3.amazonaws.com/appforest_uf/f1652071239204x650793324456610700/Web3%20Developer%20Salary.jpg',
      readTime: 10,
      date: 'May 9, 2022'
    },
    {
      id: 7,
      title: 'How I became a Solidity Developer in 12 Months?',
      image: 'https://s3.amazonaws.com/appforest_uf/f1669126877261x994238171234950400/How%20to%20become%20a%20solidity%20developer.webp',
      readTime: 10,
      date: 'Nov 22, 2022'
    },
    {
      id: 8,
      title: 'The Essential Guide to DeFi Taxes',
      image: 'https://s3.amazonaws.com/appforest_uf/f1669187572952x289566482354343100/The%20Essential%20Guide%20to%20DeFi%20Taxes.webp',
      readTime: 10,
      date: 'Nov 23, 2022'
    }
  ];

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-4">See our web3 blog</h2>
          <p className="text-gray-600">Articles on web3, remote work, job search with no experience, guides, tutorials etc.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="h-48 overflow-hidden bg-gray-200">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="text-black font-semibold mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-sm text-gray-500">
                  {blog.readTime} min read • {blog.date}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 transition-colors">
            View all blogs
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
