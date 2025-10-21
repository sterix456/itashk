import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Phone, Video, Info, ChevronLeft, Smile, Image as ImageIcon, Mic, ThumbsUp } from 'lucide-react';

const MessengerChat = ({ messages, persons, config, onDeleteMessage }) => {
  const bgColor = config.darkMode ? 'bg-black' : 'bg-white';
  const textColor = config.darkMode ? 'text-white' : 'text-black';
  const bubbleBgMe = 'bg-gradient-to-br from-blue-600 to-purple-600';
  const bubbleBgOther = config.darkMode ? 'bg-[#3a3a3c]' : 'bg-[#e4e6eb]';
  const bubbleTextOther = config.darkMode ? 'text-white' : 'text-black';

  return (
    <div className={`h-full flex flex-col ${bgColor}`}>
      {/* Status Bar */}
      {config.statusBar && (
        <div className={`px-6 py-2 flex items-center justify-between text-xs ${textColor}`}>
          <span>{config.time}</span>
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M17.778 8.222c-4.296-4.296-11.26-4.296-15.556 0A1 1 0 01.808 6.808c5.076-5.077 13.308-5.077 18.384 0a1 1 0 01-1.414 1.414zM14.95 11.05a7 7 0 00-9.9 0 1 1 0 01-1.414-1.414 9 9 0 0112.728 0 1 1 0 01-1.414 1.414zM12.12 13.88a3 3 0 00-4.242 0 1 1 0 01-1.415-1.415 5 5 0 017.072 0 1 1 0 01-1.415 1.415zM9 16a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
            <span>{config.battery}%</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className={`px-4 py-3 border-b ${config.darkMode ? 'border-gray-800' : 'border-gray-200'} flex items-center justify-between`}>
        <div className="flex items-center gap-3 flex-1">
          <ChevronLeft className="w-6 h-6 text-blue-600" />
          <Avatar className="w-9 h-9">
            <AvatarImage src={persons.other.avatar} />
            <AvatarFallback>{persons.other.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <div className={`font-semibold text-sm ${textColor}`}>{persons.other.name}</div>
            <div className="text-xs text-green-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Active
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Phone className="w-5 h-5 text-blue-600" />
          <Video className="w-5 h-5 text-blue-600" />
          <Info className="w-5 h-5 text-blue-600" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">💬</div>
              <p className={`${textColor} opacity-60`}>No messages yet</p>
              <p className="text-xs text-gray-400 mt-1">Add a message to start</p>
            </div>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isMe = msg.sender === 'me';
            const showTime = config.showTimestamps && (index === 0 || messages[index - 1].timestamp !== msg.timestamp);
            
            return (
              <div key={msg.id}>
                {showTime && (
                  <div className="text-center text-xs text-gray-400 my-3">
                    {msg.timestamp}
                  </div>
                )}
                <div className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
                  {!isMe && (
                    <Avatar className="w-7 h-7">
                      <AvatarImage src={persons.other.avatar} />
                      <AvatarFallback>{persons.other.name[0]}</AvatarFallback>
                    </Avatar>
                  )}
                  <div className="max-w-[70%]">
                    <div
                      className={`px-4 py-2 rounded-3xl ${
                        isMe ? `${bubbleBgMe} text-white` : `${bubbleBgOther} ${bubbleTextOther}`
                      }`}
                      style={{ fontSize: `${config.textSize}px` }}
                    >
                      {msg.text}
                    </div>
                    {isMe && config.showReadReceipts && msg.read && (
                      <div className="flex items-center justify-end gap-1 mt-1">
                        <Avatar className="w-3 h-3">
                          <AvatarImage src={persons.other.avatar} />
                          <AvatarFallback>{persons.other.name[0]}</AvatarFallback>
                        </Avatar>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Input Area */}
      <div className={`px-4 py-3 border-t ${config.darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
            <span className="text-white text-xl font-bold">+</span>
          </button>
          <div className={`flex-1 flex items-center gap-2 px-4 py-2 rounded-full ${
            config.darkMode ? 'bg-[#3a3a3c]' : 'bg-[#f0f2f5]'
          }`}>
            <input
              type="text"
              placeholder="Aa"
              className={`flex-1 bg-transparent outline-none text-sm ${textColor}`}
              disabled
            />
            <Smile className="w-5 h-5 text-blue-600" />
          </div>
          <button className="w-8 h-8 rounded-full flex items-center justify-center">
            <ThumbsUp className="w-5 h-5 text-blue-600" fill="currentColor" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessengerChat;
