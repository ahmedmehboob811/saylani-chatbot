
import React from 'react';
import type { Message } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';

interface MessageComponentProps {
  message: Message;
  isTyping?: boolean;
}

const MessageComponent: React.FC<MessageComponentProps> = ({ message, isTyping = false }) => {
  const isUser = message.sender === 'user';

  return (
    <div className={`flex items-end gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="flex-shrink-0">
          <BotIcon className="w-10 h-10 p-2 bg-green-500 text-white rounded-full" />
        </div>
      )}
      <div
        className={`px-4 py-3 rounded-2xl max-w-sm md:max-w-md lg:max-w-lg shadow-md ${
          isUser
            ? 'bg-green-500 text-white rounded-br-none'
            : 'bg-white text-gray-800 rounded-bl-none'
        }`}
      >
        {isTyping ? (
            <div className="flex items-center space-x-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-0"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-300"></span>
            </div>
        ) : (
          <p className="whitespace-pre-wrap">{message.text}</p>
        )}
      </div>
       {isUser && (
        <div className="flex-shrink-0">
          <UserIcon className="w-10 h-10 p-2 bg-gray-300 text-gray-700 rounded-full" />
        </div>
      )}
    </div>
  );
};

export default MessageComponent;
