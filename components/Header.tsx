import React from 'react';

interface HeaderProps {
    mode: 'booth' | 'analyzer';
    setMode: (mode: 'booth' | 'analyzer') => void;
}

const Header: React.FC<HeaderProps> = ({ mode, setMode }) => {
    const activeClass = "bg-purple-600 text-white";
    const inactiveClass = "bg-gray-700 hover:bg-gray-600 text-gray-300";

    return (
        <header className="bg-gray-800 p-4 shadow-lg flex flex-col sm:flex-row justify-between items-center">
            <div className="flex items-center mb-4 sm:mb-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h1 className="text-2xl font-bold text-white tracking-wider">
                    Gemini Time-Travel Booth
                </h1>
            </div>
            <nav className="flex space-x-2 rounded-lg p-1 bg-gray-900">
                <button
                    onClick={() => setMode('booth')}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${mode === 'booth' ? activeClass : inactiveClass}`}
                >
                    Photo Booth
                </button>
                <button
                    onClick={() => setMode('analyzer')}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${mode === 'analyzer' ? activeClass : inactiveClass}`}
                >
                    Image Analyzer
                </button>
            </nav>
        </header>
    );
};

export default Header;