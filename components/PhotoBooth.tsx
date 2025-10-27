import React, { useState } from 'react';
import type { HistoricalScene } from '../types';
import { HISTORICAL_SCENES } from '../constants';
import ImageUploader from './ImageUploader';
import Spinner from './Spinner';
import { generateTimeTravelImage, editImage } from '../services/geminiService';

const PhotoBooth: React.FC = () => {
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [selectedScene, setSelectedScene] = useState<HistoricalScene | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState('');

  const handleGenerate = async () => {
    if (!userPhoto || !selectedScene) {
      setError("Please provide your photo and select a scene.");
      return;
    }
    setError(null);
    setIsLoading(true);
    setGeneratedImage(null);
    setLoadingMessage(`Placing you in ${selectedScene.name}... This might take a moment.`);
    try {
      const result = await generateTimeTravelImage(userPhoto, selectedScene.prompt);
      setGeneratedImage(result);
    } catch (err) {
      console.error(err);
      setError("Sorry, something went wrong while creating your time-travel photo. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!generatedImage || !editPrompt) {
        setError("Please enter an edit instruction.");
        return;
    }
    setError(null);
    setIsLoading(true);
    setLoadingMessage(`Applying your edit: "${editPrompt}"...`);
    try {
        const result = await editImage(generatedImage, editPrompt);
        setGeneratedImage(result);
        setEditPrompt('');
    } catch (err) {
        console.error(err);
        setError("Failed to apply the edit. Please try a different prompt.");
    } finally {
        setIsLoading(false);
    }
  };

  const startOver = () => {
    setUserPhoto(null);
    setSelectedScene(null);
    setGeneratedImage(null);
    setEditPrompt('');
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8">
      {!generatedImage && !isLoading && (
        <>
          <section id="step1">
            <h2 className="text-2xl font-bold mb-4 text-purple-300">Step 1: Your Portrait</h2>
            <ImageUploader onImageReady={(base64) => setUserPhoto(base64 || null)} />
          </section>

          {userPhoto && (
            <section id="step2">
              <h2 className="text-2xl font-bold mb-4 text-purple-300">Step 2: Choose Your Destination</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {HISTORICAL_SCENES.map(scene => (
                  <div key={scene.id} onClick={() => setSelectedScene(scene)} className={`cursor-pointer rounded-lg overflow-hidden border-4 transition-all duration-300 ${selectedScene?.id === scene.id ? 'border-purple-500 scale-105 shadow-lg shadow-purple-500/30' : 'border-transparent hover:border-purple-400'}`}>
                    <img src={scene.imageUrl} alt={scene.name} className="w-full h-32 object-cover" />
                    <p className="bg-gray-800 p-2 text-center text-sm font-medium">{scene.name}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {userPhoto && selectedScene && (
            <section id="step3" className="text-center pt-4">
              <button onClick={handleGenerate} disabled={isLoading} className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
                Time-Travel!
              </button>
            </section>
          )}
        </>
      )}

      {isLoading && (
        <div className="flex flex-col items-center justify-center p-8 bg-gray-800/50 rounded-lg">
          <Spinner />
          <p className="mt-4 text-lg text-gray-300 animate-pulse text-center">{loadingMessage}</p>
        </div>
      )}

      {error && !isLoading && <div className="p-4 bg-red-900/50 border border-red-500 text-red-300 rounded-lg text-center">{error}</div>}

      {generatedImage && !isLoading && (
        <section id="result" className="space-y-6 animate-fade-in">
            <h2 className="text-3xl font-bold text-center text-purple-300">Your Time-Travel Portrait!</h2>
            <div className="flex justify-center">
                <img src={`data:image/png;base64,${generatedImage}`} alt="Generated time-travel" className="max-w-full md:max-w-2xl mx-auto rounded-lg shadow-2xl shadow-purple-900/30" />
            </div>
            
            <div className="p-6 bg-gray-800/50 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-gray-200">Edit Your Masterpiece</h3>
                <div className="flex flex-col sm:flex-row gap-4">
                    <input 
                        type="text" 
                        value={editPrompt}
                        onChange={(e) => setEditPrompt(e.target.value)}
                        placeholder="e.g., 'Add a retro filter' or 'Make it night time'"
                        className="flex-grow bg-gray-700 border border-gray-600 text-white rounded-md px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                    />
                    <button onClick={handleEdit} disabled={!editPrompt} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                        Apply Edit
                    </button>
                </div>
            </div>

            <div className="text-center">
                <button onClick={startOver} className="text-purple-300 hover:text-purple-200 font-semibold py-2 px-4">
                    Start a New Journey
                </button>
            </div>
        </section>
      )}
    </div>
  );
};

export default PhotoBooth;