import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { Mail, Lock, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const success = await login({ email, password });

        if (success) {
            // Get the user from local storage or context (AuthContext should have updated state)
            const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
            if (savedUser.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }
        }


        setIsLoading(false);
    };

    return (
        <AuthLayout
            heading="Welcome Back"
            subheading={
                <>
                    Enter your details to login to your account on Remote3
                    <div className="mt-6 bg-yellow-900/30 border border-yellow-700/50 rounded-lg p-4 text-left">
                        <h3 className="text-yellow-500 font-semibold mb-1">Notice to our existing users</h3>
                        <p className="text-yellow-200/80 text-sm">
                            We recently migrated to a new platform. If you were an existing user, please reset your password to access your account. If you had signed in with Google, you don't need to do anything.
                        </p>
                    </div>
                </>
            }
        >
            <form className="space-y-4 mt-8" onSubmit={handleSubmit}>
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
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black border border-gray-800 text-white pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                            required
                            disabled={isLoading}
                        />
                    </div>
                </div>

                <div className="text-left">
                    <Link to="/forgot-password" title="Forgot password" id="forgot-pw" className="text-purple-400 hover:text-purple-300 text-sm font-medium">
                        Forgot password?
                    </Link>
                </div>


                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-bold py-3 rounded-full transition-colors flex items-center justify-center gap-2"
                >
                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Login'}
                </button>

                <div className="text-center text-gray-400 text-sm">
                    Don't have an account? <Link to="/signup" className="text-pink-400 hover:text-pink-300 font-medium">Create an account</Link>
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
