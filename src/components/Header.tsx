import { Menu, LogOut, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout, isAdmin } = useAuth();

  return (
    <header className="bg-black border-b border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-white font-medium text-lg">remote3</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link to="/jobs" className="text-gray-300 hover:text-white transition-colors text-sm">Jobs</Link>
              <Link to="/internships" className="text-gray-300 hover:text-white transition-colors text-sm">Internships</Link>
              <Link to="/high-paying-jobs" className="text-gray-300 hover:text-white transition-colors text-sm">High Paying Jobs</Link>
              <Link to="/hire-talents" className="text-pink-400 hover:text-pink-300 transition-colors text-sm">Hire Talents</Link>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                {isAdmin && (
                  <Link to="/admin" className="text-purple-400 hover:text-purple-300 transition-colors text-sm px-4 py-2 font-medium">
                    Dashboard
                  </Link>
                )}
                <div className="flex items-center gap-2 px-3 py-1 bg-gray-900 rounded-full border border-gray-800">
                  <User className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-200 text-xs">{user.name.split(' ')[0]}</span>
                </div>
                <button
                  onClick={logout}
                  className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hidden md:block text-white hover:text-gray-300 transition-colors text-sm px-4 py-2">
                  Login
                </Link>
                <Link to="/signup" className="hidden md:block bg-gray-800 text-white hover:bg-gray-700 transition-colors text-sm px-4 py-2 rounded-lg">
                  Create an Account
                </Link>
              </>
            )}
            <Link to="/post-job" className="bg-purple-600 text-white hover:bg-purple-700 transition-colors text-sm px-4 py-2 rounded-lg">
              Post a Job
            </Link>
            <button className="md:hidden text-white">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

