

interface AuthLayoutProps {
    children: React.ReactNode;
    heading: string;
    subheading?: React.ReactNode;
}

export default function AuthLayout({ children, heading, subheading }: AuthLayoutProps) {
    return (
        <div className="min-h-screen bg-black flex">
            {/* Left Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-12 lg:px-24 py-12">
                <div className="max-w-md w-full mx-auto">
                    <div className="mb-10 text-center lg:text-left">
                        <h1 className="text-4xl font-bold text-white mb-3">{heading}</h1>
                        {subheading && <div className="text-gray-400">{subheading}</div>}
                    </div>
                    {children}
                </div>
            </div>

            {/* Right Side - Banner */}
            <div className="hidden lg:flex w-1/2 bg-[#6C2BD9] p-12 items-center justify-center relative overflow-hidden">
                <div className="max-w-xl relative z-10">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Build an amazing portfolio and get hired - within minutes
                    </h2>
                    <p className="text-white/80 text-lg mb-12">
                        Let the companies search for you. Showcase your projects, work experience, tell who you are with well designed pre-made portfolio templates within minutes. Then sit-back and relax.
                    </p>

                    {/* Mockup of the portfolio interface */}
                    <div className="bg-[#1a1b1e] rounded-xl overflow-hidden shadow-2xl border border-gray-800">
                        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800 bg-[#141517]">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                        </div>
                        <div className="p-6">
                            <div className="flex gap-6">
                                <div className="w-1/3 space-y-3">
                                    <div className="h-4 bg-gray-800 rounded w-3/4"></div>
                                    <div className="h-24 bg-gray-800 rounded w-full"></div>
                                    <div className="h-24 bg-gray-800 rounded w-full"></div>
                                </div>
                                <div className="w-2/3 space-y-4">
                                    <div className="h-8 bg-gray-800 rounded w-1/2"></div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="h-20 bg-gray-800 rounded"></div>
                                        <div className="h-20 bg-gray-800 rounded"></div>
                                    </div>
                                    <div className="h-32 bg-gray-800 rounded w-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Background blobs/effects */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
            </div>
        </div>
    );
}
