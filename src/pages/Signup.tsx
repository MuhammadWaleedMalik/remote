import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { User as UserIcon, Mail, Lock, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
    const navigate = useNavigate();
    const { signup } = useAuth();
    const [name, setName] = useState('');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const success = await signup({ name, email, password, role: 'user' });

        if (success) {
            navigate('/');
        }
        setIsLoading(false);
    };

    return (
        <AuthLayout
            heading="Create an account"
            subheading="Enter your details to create your account on Remote3"
        >
            <form className="space-y-4 mt-8" onSubmit={handleSubmit}>
                <div>
                    <div className="relative">
                        <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-black border border-gray-800 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                            required
                            disabled={isLoading}
                        />
                    </div>
                </div>

                <div>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black border border-gray-800 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                            required
                            disabled={isLoading}
                        />
                    </div>
                </div>

                <div>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black border border-gray-800 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                            required
                            disabled={isLoading}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-bold py-3 rounded-full transition-colors mt-2 flex items-center justify-center gap-2"
                >
                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Account'}
                </button>

                <div className="text-center text-gray-400 text-sm">
                    Already have an account? <Link to="/login" className="text-pink-400 hover:text-pink-300 font-medium">Login</Link>
                </div>

                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-800"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-black text-gray-500">or</span>
                    </div>
                </div>

                <button
                    type="button"
                    disabled={isLoading}
                    className="w-full bg-white text-black font-semibold py-3 rounded-full flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors disabled:opacity-50"
                >
                    <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
                    Sign in with Google
                </button>
            </form>
        </AuthLayout>
    );
}

