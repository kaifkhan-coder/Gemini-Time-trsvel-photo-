import React, { useState } from 'react';
import Header from './components/Header';
import PhotoBooth from './components/PhotoBooth';
import ImageAnalyzer from './components/ImageAnalyzer';

const App: React.FC = () => {
    const [mode, setMode] = useState<'booth' | 'analyzer'>('booth');

    return (
        <div className="min-h-screen bg-gray-900 font-sans">
            <Header mode={mode} setMode={setMode} />
            <main>
                {mode === 'booth' ? <PhotoBooth /> : <ImageAnalyzer />}
            </main>
            <footer className="text-center py-4 text-gray-500 text-sm">
                <p>Powered by Gemini. For entertainment purposes only.</p>
            </footer>
        </div>
    );
};

export default App;