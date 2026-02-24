import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  link?: { text: string; url: string };
}

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(2);

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: 'What jobs are in Web3?',
      answer: 'Web3 jobs span various roles including Smart Contract Developers, Blockchain Engineers, DeFi Developers, Frontend Developers, and more. The industry is rapidly growing with opportunities in crypto, NFTs, and decentralized applications.'
    },
    {
      id: 2,
      question: 'Is Web3 a good career?',
      answer: 'Web3 offers exciting career opportunities with competitive salaries, especially for technical roles. However, the industry is still volatile and requires staying updated with rapidly changing technologies.'
    },
    {
      id: 3,
      question: 'How much do Web3 jobs pay?',
      answer: 'Web3 jobs often pay above-average salaries compared to traditional tech roles. Smart Contract Developers can earn $100k-$250k+ USD/year, Frontend/Fullstack Developers $80k-$180k USD/year, and Product Managers $90k-$220k USD/year. Compensation may also include tokens or equity, which can add significant value but also come with risk.',
      link: { text: 'Web3 Developer Salary Guide', url: '#' }
    },
    {
      id: 4,
      question: 'Where to find Web3 jobs?',
      answer: 'Web3 jobs can be found on dedicated job boards like Remote3, CryptoJobs, Angel List, and general tech job platforms. LinkedIn, Twitter, and Discord communities are also great places to discover opportunities and network with companies.'
    },
    {
      id: 5,
      question: 'How to find Web3 jobs?',
      answer: 'Start by building a strong portfolio and GitHub profile showcasing your skills. Engage in the Web3 community, contribute to open-source projects, attend Web3 conferences, and network with professionals in the space.'
    },
    {
      id: 6,
      question: 'How to get Web3 jobs?',
      answer: 'Focus on learning blockchain technologies like Solidity, Rust, or Go. Build real projects and dApps, contribute to open-source Web3 projects, and actively apply to positions matching your skillset.'
    },
    {
      id: 7,
      question: 'What skills are most in demand for Web3 jobs?',
      answer: 'Key skills include Solidity/Rust programming, smart contract security auditing, DeFi protocol knowledge, frontend development, DevOps, and product management. Communication skills and understanding of decentralized systems are also crucial.'
    }
  ];

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-black mb-4">Frequently Asked Web3 Questions</h2>
          <p className="text-gray-600">Answers to common questions about web3 jobs, remote work opportunities, salaries, required skills, and more.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="border border-gray-200 rounded-lg overflow-hidden hover:border-gray-300 transition-colors"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors text-left"
              >
                <span className="font-semibold text-black">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-600 flex-shrink-0 transition-transform ${
                    openId === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openId === faq.id && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-700 leading-relaxed mb-3">
                    {faq.answer}
                  </p>
                  {faq.link && (
                    <p className="text-sm">
                      Want to learn more? Read this article for a detailed breakdown:{' '}
                      <a href={faq.link.url} className="text-purple-600 hover:text-purple-700 font-semibold">
                        {faq.link.text}
                      </a>
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
