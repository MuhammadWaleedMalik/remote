import { MessageCircle, Mail, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-blue-600 bg-opacity-10 border border-blue-500 border-opacity-20 rounded-lg p-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MessageCircle className="w-5 h-5 text-blue-400" />
            <span className="text-white">
              Get real time job alerts on Telegram
              <span className="text-blue-400 block md:inline md:ml-2">
                5 people joined today, 3,000+ members.
              </span>
            </span>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold transition-colors flex-shrink-0">
            Join Telegram Channel
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-white font-semibold mb-4">Job Categories</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Frontend Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Backend Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Full Stack Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blockchain Developer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Smart Contract Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">NFT Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Designer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sales & Marketing Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Product Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">No-Code Developer</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">More Jobs</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Customer Support Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Technical Writer Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seo Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Data Science Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">DevOps Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Crypto Jobs</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Locations</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Web3 jobs by Location</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in Europe</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in Asia</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in India</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in Singapore</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in Africa</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in USA</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in UK</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in Nigeria</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in France</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in Canada</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in Germany</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in China</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in Sydney</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs in Australia</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Web3 Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Internships</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Hackathons</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web3 Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Login</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Create Account</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Post Job - $99</a></li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-12 pt-8 border-t border-gray-800">
          <div>
            <h3 className="text-white font-semibold mb-4">Free Tools</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Discord Timestamp Generator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">LinkedIn Headline Generator <span className="text-yellow-400">[New]</span></a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">More</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Affiliate Program</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Featured Sites</a></li>
              <li><a href="#" className="hover:text-white transition-colors">NoCode Jobs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Watchdog - AI Community Manager</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Promptmonitor - AI SEO / GEO Tool</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Social</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <Twitter className="w-4 h-4" />
                <a href="#" className="hover:text-white transition-colors">Follow on Twitter</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <a href="#" className="hover:text-white transition-colors">Join Our Telegram Group</a>
              </li>
              <li><a href="#" className="hover:text-white transition-colors">Jobs RSS Feed</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of use</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Report a bug</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p className="mb-2">Remote3 is the #1 web3 job listing platform</p>
          <p>© 2021 - 2025 Remote3, Bootstrapped LLC</p>
          <p>Built in Public by Yogesh</p>
        </div>
      </div>
    </footer>
  );
}
