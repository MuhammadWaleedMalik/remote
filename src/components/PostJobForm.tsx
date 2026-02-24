import { useState } from 'react';
import { Briefcase, MapPin, DollarSign, FileText, Building, Mail, Loader2 } from 'lucide-react';
import { api } from '../services/api';
import { useNotification } from '../context/NotificationContext';

export default function PostJobForm() {
    const { showNotification } = useNotification();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: 'Remote Worldwide',
        description: '',
        salary: '',
        category: 'Full Time'
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const res = await api.createJob({
                title: formData.title,
                company: formData.company,
                location: formData.location,
                description: formData.description,
                salary: formData.salary
            });

            if (res.success) {
                showNotification("Job posted successfully!", "success");
                setFormData({
                    title: '',
                    company: '',
                    location: 'Remote Worldwide',
                    description: '',
                    salary: '',
                    category: 'Full Time'
                });
            } else {
                showNotification(res.error || "Failed to post job", "error");
            }
        } catch (error) {
            showNotification("Connection error. Job might be in draft!", "error");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto bg-gray-950 border border-gray-800 rounded-xl overflow-hidden mb-20 shadow-2xl">
            <form onSubmit={handleSubmit} className="p-8 space-y-8">
                {/* Job Details Section */}
                <div>
                    <div className="flex items-center gap-2 mb-6">
                        <Briefcase className="text-purple-500 w-5 h-5" />
                        <h2 className="text-xl font-bold text-white">Position Details</h2>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Job Title</label>
                            <input
                                type="text"
                                required
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full bg-black border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                                placeholder="e.g. Senior Smart Contract Engineer"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                                    <input
                                        type="text"
                                        required
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Salary Range</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                                    <input
                                        type="text"
                                        required
                                        value={formData.salary}
                                        onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                                        className="w-full bg-black border border-gray-800 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                                        placeholder="e.g. 20,000 - 30,000 RMB"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Job Categories</label>
                            <div className="flex flex-wrap gap-3">
                                {['Full Time', 'Part Time', 'Internship', 'Contract', 'Freelance'].map(type => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, category: type })}
                                        className={`px-4 py-2 border rounded-lg text-sm transition-all ${formData.category === type
                                            ? 'bg-purple-600 border-purple-500 text-white'
                                            : 'bg-gray-900 border-gray-800 text-gray-300 hover:border-gray-600'
                                            }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Job Description</label>
                            <div className="relative">
                                <FileText className="absolute left-4 top-4 text-gray-500 w-5 h-5" />
                                <textarea
                                    required
                                    rows={5}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-black border border-gray-800 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                                    placeholder="Describe the role, responsibilities, and requirements..."
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Company Details */}
                <div className="pt-8 border-t border-gray-900">
                    <div className="flex items-center gap-2 mb-6">
                        <Building className="text-purple-500 w-5 h-5" />
                        <h2 className="text-xl font-bold text-white">Company Information</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Company Name</label>
                            <input
                                type="text"
                                required
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                className="w-full bg-black border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                                placeholder="e.g. Tech Solutions Inc."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Company Email (Private)</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                                <input
                                    type="email"
                                    className="w-full bg-black border border-gray-800 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors opacity-50 cursor-not-allowed"
                                    placeholder="name@company.com"
                                    disabled
                                    value="Managed via Profile"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Submit Section */}
                <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm">
                        By posting a job, you agree to our Terms of Service and Privacy Policy.
                    </p>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full md:w-auto bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-bold py-3 px-12 rounded-full transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 disabled:opacity-50"
                    >
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Post Job Now'}
                    </button>
                </div>
            </form>
        </div>
    );
}
