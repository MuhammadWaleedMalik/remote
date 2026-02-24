import { ChevronDown } from 'lucide-react';

export default function TalentFAQ() {
    const faqs = [
        {
            q: "Does it cost anything for workers?",
            a: "No, Creating a profile is completely free for talents."
        },
        {
            q: "Can I pay annually or yearly?",
            a: "Yes. Email Yogesh - founder of Remote3 to pay annually at 20% discounted rate yogesh@remote3.co or DM on Twitter"
        },
        {
            q: "Can I cancel my subscription at any time?",
            a: "Yes, you can cancel your subscription anytime from the subscription management page in the app. No questions asked."
        },
        {
            q: "How does the 10% hiring fee work?",
            a: "You are required to pay a 10% hiring fee of a workers first year salary if you find them through Remote3. This only applies to hiring full-time employees and not contractors or freelancers. Email Yogesh at yogesh@remote3.co or DM on Twitter to coordinate payment."
        },
        {
            q: "Can I get a refund if I'm charged after forgetting to cancel the subscription?",
            a: "Yes, you can get a refund if you get charged the next month if you forgot to cancel if you contact us within 24 hours of getting charged. Email Yogesh at yogesh@remote3.co or DM on Twitter to coordinate refund."
        }
    ];

    return (
        <div className="bg-black py-20 px-4">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold text-white mb-8">Frequently Asked Questions</h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border-b border-gray-800 pb-4">
                            <div className="flex items-center justify-between cursor-pointer group">
                                <h3 className="text-gray-200 font-medium group-hover:text-white">{faq.q}</h3>
                                <ChevronDown className="text-gray-500 w-5 h-5" />
                            </div>
                            <div className="mt-2 text-gray-400 text-sm leading-relaxed">
                                {faq.a}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
