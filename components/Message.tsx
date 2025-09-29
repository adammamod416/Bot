import React from 'react';
import { Bot } from '../types';

interface BotCardProps {
  bot: Bot;
}

// A generic icon for all user-submitted bots
const GenericBotIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.82m5.84-2.56a12.02 12.02 0 0 0-5.84 0m5.84 0a11.96 11.96 0 0 1 2.25 5.84m-8.09 0a11.96 11.96 0 0 1 2.24-5.84m-8.09 0a6 6 0 0 1-5.84-7.38c.64.12 1.28.28 1.92.48m11.84 6.9a6 6 0 0 0-5.84-7.38c-.64-.16-1.28-.32-1.92-.48m-5.84 7.38a11.96 11.96 0 0 0 2.24 5.84m8.09-13.22a12.02 12.02 0 0 0-5.84 0m5.84 0a11.96 11.96 0 0 1 2.25-5.84m-8.09 0a11.96 11.96 0 0 1 2.24-5.84M5.16 4.62A6 6 0 0 1 11 1.02v4.82m0 0a12.02 12.02 0 0 1-5.84 0M11 5.84a11.96 11.96 0 0 0-2.24-5.84m8.09 13.22a6 6 0 0 1 5.84 7.38c-.64-.12-1.28-.28-1.92-.48M11 18.16v4.82a6 6 0 0 0 5.84-7.38c-.64.16-1.28.32-1.92.48m-5.84-7.38a12.02 12.02 0 0 1 5.84 0" />
    </svg>
);


const BotCard: React.FC<BotCardProps> = ({ bot }) => {
  const { name, username, description, author } = bot;

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg hover:shadow-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 flex flex-col">
      <div className="p-6 flex-grow">
        <div className="flex items-center mb-4">
          <GenericBotIcon className="w-12 h-12 text-cyan-400 mr-4" />
          <div>
            <h3 className="text-xl font-bold text-white">{name}</h3>
            <p className="text-sm text-cyan-400 font-mono">@{username}</p>
          </div>
        </div>
        <p className="text-gray-300 text-sm mb-4">{description}</p>
        <p className="text-xs text-gray-500">By: {author}</p>
      </div>
      <div className="border-t border-gray-700 p-4 bg-gray-800/50 rounded-b-xl flex items-center justify-between">
        <a
          href={`https://t.me/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-500 transition-colors duration-200 text-sm"
        >
          Start Chat
        </a>
      </div>
    </div>
  );
};

export default BotCard;