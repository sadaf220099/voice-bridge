import React, { useState, useRef, useEffect } from 'react';
import { Camera, Volume2, ArrowLeft, Lightbulb } from 'lucide-react';
import Button from '../shared/button';
import { Icon } from '@iconify/react';

export default function SignToSpeechApp() {
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatedText, setTranslatedText] = useState('');
  const [stream, setStream] = useState(null);
  const videoRef = useRef(null);

  const startTranslation = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 1280, height: 720 },
        audio: false 
      });
      
      setStream(mediaStream);
      setIsTranslating(true);
      
      // Wait for next render cycle to set video source
      setTimeout(() => {
        if (videoRef.current && mediaStream) {
          videoRef.current.srcObject = mediaStream;
        }
      }, 100);
      
      // Simulate translation (in a real app, this would process video frames)
      setTimeout(() => {
        setTranslatedText('Hello! This is a sample translation from sign language.');
      }, 2000);
    } catch (err) {
      console.error('Error accessing camera:', err);
      alert('Could not access camera. Please ensure you have granted camera permissions.');
    }
  };

  const stopTranslation = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsTranslating(false);
  };

  const playAudio = () => {
    if (translatedText && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(translatedText);
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    if (isTranslating && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
    }
    
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream, isTranslating]);

  return (
    <div className="min-h-screen w-full bg-[#F3F4F6] p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <Button 
            className="btn-secondary w-[140px] text-xs font-normal text-gray-700 hover:text-gray-900" 
            text="Back to Home" 
            icon="formkit:arrowleft"
            iconPosition="left"
            iconClass="w-2 h-2"
          />
          <h1 className="text-3xl font-bold text-gray-900 absolute left-1/2 transform -translate-x-1/2">
            Sign-to-Speech Translation
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Camera Feed</h2>
            
            <div className="relative bg-slate-900 rounded-lg overflow-hidden aspect-video mb-4">
              {isTranslating ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <Camera size={64} className="mb-4 opacity-80" />
                  <h3 className="text-2xl font-bold mb-2">Camera Not Enabled</h3>
                  <p className="text-sm text-gray-300">Click "Start Translation" to begin</p>
                </div>
              )}
            </div>

           
            <button
              onClick={isTranslating ? stopTranslation : startTranslation}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors mb-4"
            >
              <Camera size={20} />
              {isTranslating ? 'Stop Translation' : 'Start Translation'}
            </button>

         
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <Lightbulb size={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Tips for best results:</h4>
                  <ul className="space-y-1 text-sm text-blue-800">
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>Ensure good lighting</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>Keep hands clearly visible</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>Sign at a moderate pace</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>Face the camera directly</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4 gap-2">
              <h2 className="text-2xl font-bold text-gray-900">Real-Time Translation</h2>
              <Button
                onClick={playAudio}
                disabled={!translatedText}
                className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 disabled:bg-gray-100 disabled:text-gray-400 text-blue-600 font-medium py-2 px-4 rounded-lg transition-colors disabled:cursor-not-allowed" 
                text="Play Audio" 
                icon="tabler:volume"
                iconPosition='left'
              />
            </div>

          
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 min-h-[400px] flex items-center justify-center">
              {translatedText ? (
                <p className="text-gray-900 text-lg leading-relaxed">{translatedText}</p>
              ) : (
                <p className="text-gray-400 text-center">Translated text will appear here...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}