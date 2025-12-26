import React, { useState } from 'react';
import { Camera, X, Volume2, ArrowLeft, Info } from 'lucide-react';
import Button from '../shared/button';

export default function SignToTextTranslation() {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [translations, setTranslations] = useState([
    { text: 'Hello', time: '2:57:18 PM' },
    { text: 'Thank you', time: '2:57:18 PM' },
    { text: 'How are you?', time: '2:57:18 PM' },
    { text: 'Good morning', time: '2:57:18 PM' },
    { text: 'Nice to meet you', time: '2:57:18 PM' },
  ]);

  const handleStartSession = () => {
    setIsSessionActive(true);
  };

  const handleEndSession = () => {
    setIsSessionActive(false);
  };

  const handlePlayAudio = () => {
    // Audio playback functionality would go here
    console.log('Playing audio...');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
   
       <div className="max-w-6xl mx-auto mb-8">
       
      <div className="mb-8 flex items-center justify-between">
          <Button
            className="btn-secondary w-[140px] text-xs font-normal text-gray-700 hover:text-gray-900" 
            text="Back to Home" 
            icon="formkit:arrowleft"
            iconPosition="left"
            iconClass="w-2 h-2"
          />
          <h1 className="text-3xl font-bold text-gray-900 absolute left-1/2 transform -translate-x-1/2">
            Sign-to-Text Translation
          </h1>
        </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
       
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">Camera Feed</h2>
      
          <div className="bg-slate-900 rounded-lg aspect-video flex flex-col items-center justify-center mb-4">
            <Camera className="w-16 h-16 text-white mb-4" />
            <h3 className="text-white text-xl font-semibold mb-2">Camera Enabled</h3>
            <p className="text-gray-300 text-sm">Click "Start Translation" to begin</p>
          </div>

          <button
            onClick={handleEndSession}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors mb-4"
          >
            <X className="w-5 h-5" />
            End Session
          </button>

        
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-start gap-2 mb-3">
              <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <h3 className="font-semibold text-gray-900">Tips for best results:</h3>
            </div>
            <ul className="space-y-1 text-sm text-gray-700 ml-7">
              <li>• Ensure good lighting</li>
              <li>• Keep hands clearly visible</li>
              <li>• Sign at a moderate pace</li>
              <li>• Face the camera directly</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold">Real-Time Translation</h2>
            <button
              onClick={handlePlayAudio}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Volume2 className="w-4 h-4" />
              <span className="text-sm">Play Audio</span>
            </button>
          </div>

         
          <div className="bg-gray-50 rounded-lg p-4 h-96 overflow-y-auto mb-4">
            <div className="space-y-3">
              {translations.map((translation, index) => (
                <div key={index} className="bg-white rounded-lg p-3 shadow-sm">
                  <p className="text-gray-900 font-medium">{translation.text}</p>
                  <p className="text-gray-400 text-xs mt-1">{translation.time}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-700 text-sm">Waiting for your sign gestures...</span>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}