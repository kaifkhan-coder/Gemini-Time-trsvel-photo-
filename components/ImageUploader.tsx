import React, { useRef, useState, useCallback } from 'react';

interface ImageUploaderProps {
  onImageReady: (base64: string) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageReady }) => {
  const [source, setSource] = useState<'upload' | 'camera' | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        const base64 = result.split(',')[1];
        onImageReady(base64);
        setImagePreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera: ", err);
      alert("Could not access camera. Please ensure you have given permission.");
      setSource(null);
    }
  };

  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0, videoRef.current.videoWidth, videoRef.current.videoHeight);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        const base64 = dataUrl.split(',')[1];
        onImageReady(base64);
        setImagePreview(dataUrl);

        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
        setSource(null);
      }
    }
  }, [onImageReady]);
  
  const reset = () => {
    setImagePreview(null);
    setSource(null);
    if(fileInputRef.current) fileInputRef.current.value = "";
    onImageReady("");
  };

  if (imagePreview) {
    return (
      <div className="text-center p-4 border-2 border-dashed border-gray-600 rounded-lg">
          <img src={imagePreview} alt="Selected" className="max-h-64 mx-auto rounded-md shadow-lg" />
          <button onClick={reset} className="mt-4 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors duration-300">
              Use a different photo
          </button>
      </div>
    );
  }

  if (source === 'camera') {
    return (
      <div className="flex flex-col items-center p-4 border-2 border-dashed border-gray-600 rounded-lg">
          <video ref={videoRef} autoPlay className="w-full max-w-md rounded-md shadow-lg mb-4"></video>
          <canvas ref={canvasRef} className="hidden"></canvas>
          <div className="flex space-x-4">
            <button onClick={capturePhoto} className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded transition-colors duration-300">
                Take Photo
            </button>
            <button onClick={() => setSource(null)} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition-colors duration-300">
                Back
            </button>
          </div>
      </div>
    );
  }
  
  return (
    <div className="p-6 text-center border-2 border-dashed border-gray-600 rounded-lg bg-gray-800/50">
      <h3 className="text-lg font-medium text-gray-200 mb-4">Provide Your Photo</h3>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
        <button onClick={() => fileInputRef.current?.click()} className="w-full sm:w-auto flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
            Upload Photo
        </button>
        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
        <span className="text-gray-400">or</span>
        <button onClick={() => { setSource('camera'); startCamera(); }} className="w-full sm:w-auto flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition-colors duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 4.553A1 1 0 0116 5.5v9a1 1 0 01-1.447.894L10 12.618V7.382l4.553-2.829z" /></svg>
            Use Camera
        </button>
      </div>
    </div>
  );
};

export default ImageUploader;