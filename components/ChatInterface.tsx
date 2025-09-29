import React, { useState } from 'react';
import { Bot } from '../types';
import BotCard from './Message';
import { verifyBotWithAI } from '../services/geminiService';

const readFileAsText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsText(file);
    });
};

const BotGallery: React.FC = () => {
    const [bots, setBots] = useState<Bot[]>([]);
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [description, setDescription] = useState('');
    const [author, setAuthor] = useState('');
    const [files, setFiles] = useState<FileList | null>(null);
    const [isVerifying, setIsVerifying] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!name || !username || !description || !author) {
            alert('Please fill out all required fields.');
            return;
        }

        setIsVerifying(true);
        setError(null);

        let codeContent: string | null = null;
        if (files && files.length > 0) {
            try {
                codeContent = await readFileAsText(files[0]);
            } catch (readError) {
                setError("Could not read the uploaded file.");
                setIsVerifying(false);
                return;
            }
        }
        
        try {
            const verificationResult = await verifyBotWithAI(name, username, description, codeContent);

            if (verificationResult.isValid) {
                const newBot: Bot = {
                    id: new Date().toISOString(),
                    name,
                    username,
                    description,
                    author,
                };

                setBots(prevBots => [newBot, ...prevBots]);

                // Reset form
                setName('');
                setUsername('');
                setDescription('');
                setAuthor('');
                setFiles(null);
                const fileInput = e.currentTarget.querySelector('input[type="file"]') as HTMLInputElement;
                if(fileInput) fileInput.value = '';

            } else {
                setError(`AI Check Failed: ${verificationResult.reason}`);
            }
        } catch (apiError) {
             setError("An unexpected error occurred during AI verification.");
        } finally {
            setIsVerifying(false);
        }
    };


    return (
        <div className="w-full max-w-5xl mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Showcase Your Bot</h2>
                <p className="mt-4 text-lg text-gray-400">Add your Telegram bot to the gallery. Each submission is verified by AI.</p>
            </div>
            
            <div id="add-bot-form" className="mb-16 p-8 bg-gray-800/50 border border-gray-700 rounded-xl">
                 <h3 className="text-2xl font-bold text-white mb-2 text-center">Add a New Bot</h3>
                 {error && <p className="text-red-400 text-center mb-4 text-sm">{error}</p>}
                 <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <label htmlFor="bot-name" className="block text-sm font-medium text-gray-300 mb-2">Bot Name</label>
                        <input type="text" id="bot-name" value={name} onChange={e => setName(e.target.value)} className="w-full bg-gray-700 border border-gray-600 text-white rounded-md p-2 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500" required />
                    </div>
                    <div>
                        <label htmlFor="bot-username" className="block text-sm font-medium text-gray-300 mb-2">Bot Username <span className="text-gray-400">(without @)</span></label>
                        <input type="text" id="bot-username" value={username} onChange={e => setUsername(e.target.value)} className="w-full bg-gray-700 border border-gray-600 text-white rounded-md p-2 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500" required />
                    </div>
                     <div>
                        <label htmlFor="author-name" className="block text-sm font-medium text-gray-300 mb-2">Your Name / Alias</label>
                        <input type="text" id="author-name" value={author} onChange={e => setAuthor(e.target.value)} className="w-full bg-gray-700 border border-gray-600 text-white rounded-md p-2 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500" required />
                    </div>
                    <div className="md:col-span-2">
                         <label htmlFor="bot-description" className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                         <textarea id="bot-description" value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full bg-gray-700 border border-gray-600 text-white rounded-md p-2 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500" required></textarea>
                    </div>
                     <div className="md:col-span-2">
                        <label htmlFor="code-files" className="block text-sm font-medium text-gray-300 mb-2">Code File (Optional, but helps with verification)</label>
                        <input type="file" id="code-files" onChange={e => setFiles(e.target.files)} className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-sky-600 file:text-white hover:file:bg-sky-500" />
                    </div>
                    <div className="md:col-span-2 text-center mt-4">
                        <button 
                           type="submit" 
                           className="inline-flex items-center justify-center bg-cyan-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-cyan-500 transition-colors duration-200 disabled:bg-gray-500 disabled:cursor-not-allowed"
                           disabled={isVerifying}
                        >
                           {isVerifying ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Verifying with AI...
                            </>
                           ) : (
                             'Submit Bot'
                           )}
                        </button>
                    </div>
                 </form>
            </div>

            <div className="border-t border-gray-700 pt-10">
                <h3 className="text-2xl font-bold text-white mb-8 text-center">Community Bots</h3>
                {bots.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {bots.map(bot => (
                            <BotCard key={bot.id} bot={bot} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-500 py-12">
                        <p>No bots have been added yet.</p>
                        <p>Be the first to showcase your creation using the form above!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BotGallery;