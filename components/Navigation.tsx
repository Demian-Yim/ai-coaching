import React from 'react';

const Navigation: React.FC = () => {
    return (
        <nav className="bg-gray-950/70 backdrop-blur-md sticky top-0 z-50 shadow-lg shadow-black/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <p className="text-xl font-bold text-indigo-400">AI 내 비서 만들기</p>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <a href="#target" className="text-gray-400 hover:text-indigo-300 px-3 py-2 rounded-md text-sm font-medium">이 코칭이 필요한 당신</a>
                            <a href="#results" className="text-gray-400 hover:text-indigo-300 px-3 py-2 rounded-md text-sm font-medium">Before & After</a>
                            <a href="#curriculum" className="text-gray-400 hover:text-indigo-300 px-3 py-2 rounded-md text-sm font-medium">6시간 로드맵</a>
                            <a href="#details" className="text-gray-400 hover:text-indigo-300 px-3 py-2 rounded-md text-sm font-medium">과정 안내</a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
