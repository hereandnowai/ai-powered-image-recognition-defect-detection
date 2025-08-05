import React, { useState, useRef, useCallback } from 'react';
import { UploadIcon } from './icons/UploadIcon';
import { CameraIcon } from './icons/CameraIcon';
import { XIcon } from './icons/XIcon';

interface ImageInputProps {
    onImageSelect: (src: string) => void;
    isProcessing: boolean;
}

const ImageInput: React.FC<ImageInputProps> = ({ onImageSelect, isProcessing }) => {
    const [isWebcamActive, setIsWebcamActive] = useState(false);
    const [webcamError, setWebcamError] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                onImageSelect(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const startWebcam = useCallback(async () => {
        setWebcamError(null);
        try {
            if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 } });
                streamRef.current = stream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
                setIsWebcamActive(true);
            } else {
                setWebcamError("Webcam not supported by this browser.");
            }
        } catch (err) {
            console.error("Webcam error:", err);
            if (err instanceof DOMException) {
                if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
                    setWebcamError("Webcam permission denied. Please allow camera access in your browser settings.");
                } else if (err.name === "NotFoundError") {
                    setWebcamError("No webcam found. Please ensure a camera is connected and enabled.");
                } else {
                    setWebcamError("Could not access webcam. Please check permissions and connections.");
                }
            } else {
                 setWebcamError("Could not access webcam. Please check permissions.");
            }
        }
    }, []);
    
    const stopWebcam = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        setIsWebcamActive(false);
    }, []);

    const handleCapture = () => {
        if (videoRef.current) {
            const canvas = document.createElement('canvas');
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;
            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/jpeg');
                onImageSelect(dataUrl);
            }
            stopWebcam();
        }
    };

    if (isWebcamActive) {
        return (
             <div className="w-full max-w-2xl mx-auto bg-gray-800 rounded-lg p-6 shadow-2xl border border-gray-700">
                <div className="relative">
                     <video ref={videoRef} autoPlay playsInline className="w-full h-auto rounded-md" />
                     <button onClick={stopWebcam} className="absolute top-2 right-2 p-2 bg-gray-900/50 rounded-full hover:bg-gray-900/80 transition-colors">
                         <XIcon className="w-6 h-6 text-white" />
                     </button>
                </div>
                 {webcamError && <p className="text-red-400 text-center mt-2">{webcamError}</p>}
                <div className="mt-4 flex justify-center">
                    <button onClick={handleCapture} className="flex items-center space-x-2 px-6 py-3 bg-[#FFDF00] text-[#004040] font-semibold rounded-lg shadow-md hover:bg-yellow-500 transition-all transform hover:scale-105">
                         <CameraIcon className="w-6 h-6" />
                        <span>Capture Image</span>
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
            <div 
                onClick={() => fileInputRef.current?.click()}
                className="group relative flex flex-col items-center justify-center p-10 bg-gray-800 border-2 border-dashed border-gray-600 rounded-xl cursor-pointer hover:border-[#FFDF00] hover:bg-gray-800/50 transition-all duration-300">
                <UploadIcon className="w-16 h-16 text-gray-500 group-hover:text-[#FFDF00] transition-colors" />
                <h3 className="mt-4 text-xl font-semibold text-gray-200">Upload Image</h3>
                <p className="mt-1 text-sm text-gray-400">Drag & drop or click to select a file</p>
                <p className="mt-1 text-xs text-gray-500">PNG, JPG, BMP up to 10MB</p>
                <input ref={fileInputRef} type="file" accept="image/png, image/jpeg, image/bmp" className="hidden" onChange={handleFileChange} />
            </div>
            
            <div 
                onClick={startWebcam}
                className="group relative flex flex-col items-center justify-center p-10 bg-gray-800 border-2 border-dashed border-gray-600 rounded-xl cursor-pointer hover:border-[#FFDF00] hover:bg-gray-800/50 transition-all duration-300">
                <CameraIcon className="w-16 h-16 text-gray-500 group-hover:text-[#FFDF00] transition-colors" />
                <h3 className="mt-4 text-xl font-semibold text-gray-200">Use Webcam</h3>
                <p className="mt-1 text-sm text-gray-400">Analyze a real-time video stream</p>
                 {webcamError && <p className="text-red-400 text-center mt-2 text-xs">{webcamError}</p>}
            </div>
        </div>
    );
};

export default ImageInput;