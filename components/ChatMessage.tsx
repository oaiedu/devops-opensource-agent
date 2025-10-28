
import React from 'react';
import { Message, MessageSender } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.sender === MessageSender.BOT;

  const wrapperClasses = `flex items-start gap-3 md:gap-4 my-4 ${isBot ? '' : 'flex-row-reverse'}`;
  const messageClasses = `p-4 rounded-2xl max-w-lg lg:max-w-xl xl:max-w-3xl break-words ${
    isBot
      ? 'bg-gray-700 text-gray-200 rounded-tl-none'
      : 'bg-indigo-600 text-white rounded-tr-none'
  }`;
  const iconWrapperClasses = `flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center ${
    isBot ? 'bg-teal-500' : 'bg-blue-500'
  }`;
  
  // A simple markdown-to-html converter for bold text and code blocks
  const formatText = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/```([\s\S]*?)```/g, '<pre class="bg-gray-800 text-sm p-3 rounded-lg overflow-x-auto my-2"><code>$1</code></pre>')
      .replace(/`(.*?)`/g, '<code class="bg-gray-800 text-indigo-300 px-1 py-0.5 rounded">$1</code>');
  };

  return (
    <div className={wrapperClasses}>
      <div className={iconWrapperClasses}>
        {isBot ? (
          <BotIcon className="w-5 h-5 md:w-6 md:h-6 text-white" />
        ) : (
          <UserIcon className="w-5 h-5 md:w-6 md:h-6 text-white" />
        )}
      </div>
      <div className={messageClasses} dangerouslySetInnerHTML={{ __html: formatText(message.text) }} />
    </div>
  );
};

export default ChatMessage;
