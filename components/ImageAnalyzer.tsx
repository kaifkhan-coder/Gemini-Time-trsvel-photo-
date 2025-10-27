import React, { useState } from 'react';
import ImageUploader from './ImageUploader';
import Spinner from './Spinner';
import { analyzeImage } from '../services/geminiService';

const ImageAnalyzer: React.FC = () => {
    const [imageToAnalyze, setImageToAnalyze] = useState<string | null>(null);
    const [analysis, setAnalysis] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleAnalyze = async () => {
        if (!imageToAnalyze) {
            setError("Please provide a photo to analyze.");
            return;
        }
        setError(null);
        setIsLoading(true);
        setAnalysis('');
        try {
            const result = await analyzeImage(imageToAnalyze);
            setAnalysis(result);
        } catch (err) {
            console.error(err);
            setError("Sorry, an error occurred during analysis. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const reset = () => {
        setImageToAnalyze(null);
        setAnalysis('');
        setError(null);
        setIsLoading(false);
    };

    return (
        <div className="container mx-auto p-4 md:p-8 space-y-8">
            <h2 className="text-3xl font-bold text-center text-purple-300">Analyze an Image</h2>
            <p className="text-center text-gray-400 max-w-2xl mx-auto">Upload any photo and let Gemini provide a detailed analysis of its contents, context, and potential meaning.</p>

            {!imageToAnalyze && !analysis && (
                <section>
                    <ImageUploader onImageReady={(base64) => setImageToAnalyze(base64 || null)} />
                </section>
            )}

            {imageToAnalyze && !analysis && !isLoading && (
                 <section className="text-center">
                    <button onClick={handleAnalyze} disabled={isLoading} className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
                        Analyze This Image
                    </button>
                </section>
            )}

            {isLoading && (
                <div className="flex flex-col items-center justify-center p-8 bg-gray-800/50 rounded-lg">
                    <Spinner />
                    <p className="mt-4 text-lg text-gray-300 animate-pulse">Analyzing your image...</p>
                </div>
            )}
            
            {error && !isLoading && <div className="p-4 bg-red-900/50 border border-red-500 text-red-300 rounded-lg text-center">{error}</div>}

            {analysis && !isLoading && (
                <section className="space-y-6 animate-fade-in">
                    <h3 className="text-2xl font-bold text-center text-purple-300">Analysis Result</h3>
                    <div className="p-6 bg-gray-800 rounded-lg prose prose-invert max-w-none text-gray-300 whitespace-pre-wrap">
                        {analysis}
                    </div>
                    <div className="text-center">
                        <button onClick={reset} className="text-purple-300 hover:text-purple-200 font-semibold py-2 px-4">
                            Analyze Another Image
                        </button>
                    </div>
                </section>
            )}
        </div>
    );
};

export default ImageAnalyzer;