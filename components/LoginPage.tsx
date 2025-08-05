import React, { useState } from 'react';

interface LoginPageProps {
    onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you'd validate credentials here
        if (email && password) {
            onLogin();
        } else {
            alert('Please enter both email/ID and password.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex items-center justify-center p-4">
            <div className="w-full max-w-md mx-auto bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl p-8">
                <div className="flex justify-center mb-6">
                    <img 
                        src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" 
                        className="h-12" 
                        alt="HERE AND NOW AI Logo" 
                    />
                </div>
                
                <h2 className="text-2xl font-bold text-center text-gray-200 mb-1">Sign In</h2>
                <p className="text-center text-gray-400 mb-8">Welcome to the AI Defect Detection dashboard.</p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="text-sm font-medium text-gray-300 block mb-2">
                            Email or Employee ID
                        </label>
                        <input
                            type="text"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2.5 bg-gray-700/50 border border-gray-600 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFDF00] focus:border-[#FFDF00]"
                            placeholder="e.g., qa-manager@example.com"
                            required
                        />
                    </div>
                    
                    <div>
                        <label htmlFor="password" className="text-sm font-medium text-gray-300 block mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2.5 bg-gray-700/50 border border-gray-600 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFDF00] focus:border-[#FFDF00]"
                            placeholder="••••••••••"
                            required
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 rounded border-gray-500 bg-gray-700 text-[#FFDF00] focus:ring-[#FFDF00]"/>
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">Remember me</label>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-[#004040] bg-[#FFDF00] hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-yellow-400 transition-transform transform hover:scale-105"
                        >
                            Sign In
                        </button>
                    </div>
                </form>
                 <p className="text-center text-gray-500 mt-8 text-xs italic">designed with passion for innovation</p>
            </div>
        </div>
    );
};

export default LoginPage;