
import React, { useState, useCallback } from 'react';
import { Defect, ActiveTab } from './types';
import { detectDefectsInImage } from './services/geminiService';

import Header from './components/Header';
import ImageInput from './components/ImageInput';
import ResultsDisplay from './components/ResultsDisplay';
import DefectTable from './components/DefectTable';
import Dashboard from './components/Dashboard';
import LoginPage from './components/LoginPage';
import SolutionsGuide from './components/SolutionsGuide';
import { LoaderIcon } from './components/icons/LoaderIcon';
import Footer from './components/Footer';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [activeTab, setActiveTab] = useState<ActiveTab>(ActiveTab.INSPECTOR);
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [defects, setDefects] = useState<Defect[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [imageDimensions, setImageDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 });

    const handleLogin = useCallback(() => {
        setIsAuthenticated(true);
    }, []);

    const handleLogout = useCallback(() => {
        setIsAuthenticated(false);
        // Reset state on logout
        setActiveTab(ActiveTab.INSPECTOR);
        handleClear();
    }, []);

    const handleImageSelect = useCallback(async (src: string) => {
        setImageSrc(src);
        setDefects([]);
        setError(null);
        setIsLoading(true);

        const img = new Image();
        img.onload = async () => {
            setImageDimensions({ width: img.width, height: img.height });
            try {
                const detectedDefects = await detectDefectsInImage(src);
                setDefects(detectedDefects);
            } catch (err) {
                console.error(err);
                setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            } finally {
                setIsLoading(false);
            }
        };
        img.onerror = () => {
            setError('Failed to load image dimensions.');
            setIsLoading(false);
        };
        img.src = src;
    }, []);

    const handleClear = () => {
        setImageSrc(null);
        setDefects([]);
        setError(null);
        setIsLoading(false);
        setImageDimensions({ width: 0, height: 0 });
    };

    const renderContent = () => {
        if (activeTab === ActiveTab.DASHBOARD) {
            return <Dashboard />;
        }
        
        if (activeTab === ActiveTab.SOLUTIONS) {
            return <SolutionsGuide />;
        }

        if (isLoading) {
            return (
                <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-800 rounded-lg shadow-xl w-full max-w-md mx-auto mt-10">
                    <LoaderIcon className="w-16 h-16 animate-spin text-[#FFDF00]" />
                    <p className="mt-4 text-xl font-semibold text-gray-200">Analyzing Image...</p>
                    <p className="text-gray-400">Our AI is scanning for defects. Please wait a moment.</p>
                </div>
            );
        }

        if (error) {
            return (
                 <div className="flex flex-col items-center justify-center text-center p-8 bg-red-900/20 border border-red-500 rounded-lg shadow-xl w-full max-w-md mx-auto mt-10">
                    <p className="text-xl font-semibold text-red-300">Analysis Failed</p>
                    <p className="text-red-400 mt-2">{error}</p>
                    <button
                        onClick={handleClear}
                        className="mt-6 px-4 py-2 bg-[#FFDF00] text-[#004040] rounded-md hover:bg-yellow-500 font-semibold transition-colors">
                        Try Again
                    </button>
                </div>
            );
        }

        if (imageSrc) {
            return (
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 w-full">
                    <div className="lg:col-span-3">
                       <ResultsDisplay imageSrc={imageSrc} defects={defects} imageDimensions={imageDimensions} />
                    </div>
                    <div className="lg:col-span-2">
                        <DefectTable defects={defects} onClear={handleClear} />
                    </div>
                </div>
            );
        }

        return <ImageInput onImageSelect={handleImageSelect} isProcessing={isLoading} />;
    };

    if (!isAuthenticated) {
        return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col">
            <Header onLogout={handleLogout} />
            <main className="p-4 sm:p-6 md:p-8 flex-grow">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-6 border-b border-gray-700">
                        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                            <button
                                onClick={() => setActiveTab(ActiveTab.INSPECTOR)}
                                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === ActiveTab.INSPECTOR ? 'border-[#FFDF00] text-[#FFDF00]' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'}`}
                            >
                                Inspector
                            </button>
                            <button
                                onClick={() => setActiveTab(ActiveTab.DASHBOARD)}
                                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === ActiveTab.DASHBOARD ? 'border-[#FFDF00] text-[#FFDF00]' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'}`}
                            >
                                Dashboard
                            </button>
                             <button
                                onClick={() => setActiveTab(ActiveTab.SOLUTIONS)}
                                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === ActiveTab.SOLUTIONS ? 'border-[#FFDF00] text-[#FFDF00]' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'}`}
                            >
                                Solutions
                            </button>
                        </nav>
                    </div>

                    {renderContent()}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;
