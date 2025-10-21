import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Phone, Video, Info } from 'lucide-react';

const InstagramChat = ({ messages, persons, config, onDeleteMessage }) => {
  const bgColor = config.darkMode ? 'bg-black' : 'bg-white';
  const textColor = config.darkMode ? 'text-white' : 'text-black';
  const secondaryTextColor = config.darkMode ? 'text-gray-400' : 'text-gray-500';
  const bubbleBgMe = config.darkMode ? 'bg-[#3797f0]' : 'bg-[#3797f0]';
  const bubbleBgOther = config.darkMode ? 'bg-[#262626]' : 'bg-[#efefef]';
  const borderColor = config.darkMode ? 'border-[#262626]' : 'border-[#dbdbdb]';

  return (
    <div className={`h-full flex flex-col ${bgColor}`}>
      {/* Status Bar */}
      {config.statusBar && (
        <div className={`px-6 py-2 flex items-center justify-between text-xs font-semibold ${textColor}`}>
          <span className="tracking-tight">{config.time}</span>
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
      <div className={`px-4 py-2.5 border-b ${borderColor} flex items-center justify-between`}>
        <div className="flex items-center gap-3 flex-1">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={textColor}>
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <Avatar className="w-8 h-8 ring-0">
            <AvatarImage src={persons.other.avatar} />
            <AvatarFallback>{persons.other.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className={`font-semibold text-sm ${textColor}`}>{persons.other.name}</div>
            <div className={`text-xs ${secondaryTextColor}`}>Active now</div>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <Phone className={`w-5 h-5 ${textColor}`} strokeWidth={2} />
          <Video className={`w-5 h-5 ${textColor}`} strokeWidth={2} />
          <Info className={`w-5 h-5 ${textColor}`} strokeWidth={2} />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 relative">
                <svg viewBox="0 0 96 96" className={textColor} fill="none">
                  <path d="M48 0c26.5 0 48 20.5 48 45.8C96 71 74.5 91.5 48 91.5c-4.5 0-9-.6-13.2-1.8-1.5-.4-3-.3-4.4.4L16.5 95.5c-2 1-4.4-.5-4.4-2.8v-13c0-1.2-.5-2.3-1.4-3C4.2 71 0 59 0 45.8 0 20.5 21.5 0 48 0z" fill="currentColor" fillOpacity="0.1"/>
                </svg>
              </div>
              <p className={`${secondaryTextColor} text-sm`}>No messages yet</p>
            </div>
          </div>
        ) : (
          <div className="space-y-1">
            {messages.map((msg, index) => {
              const isMe = msg.sender === 'me';
              const showTime = config.showTimestamps && (index === 0 || messages[index - 1].timestamp !== msg.timestamp);
              const showAvatar = !isMe && (index === messages.length - 1 || messages[index + 1]?.sender !== msg.sender);
              
              return (
                <div key={msg.id}>
                  {showTime && (
                    <div className={`text-center text-xs ${secondaryTextColor} font-medium my-4`}>
                      {msg.timestamp}
                    </div>
                  )}
                  <div className={`flex items-end gap-2 mb-0.5 ${isMe ? 'justify-end' : 'justify-start'}`}>
                    {!isMe && (
                      <div className="w-6 h-6 flex-shrink-0">
                        {showAvatar && (
                          <Avatar className="w-6 h-6 ring-0">
                            <AvatarImage src={persons.other.avatar} />
                            <AvatarFallback className="text-xs">{persons.other.name[0]}</AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    )}
                    <div
                      className={`max-w-[65%] px-3 py-2 ${
                        isMe 
                          ? `${bubbleBgMe} text-white rounded-[18px] rounded-br-[4px]` 
                          : `${bubbleBgOther} ${textColor} rounded-[18px] rounded-bl-[4px]`
                      }`}
                      style={{ 
                        fontSize: `${config.textSize}px`,
                        lineHeight: '1.4',
                        wordBreak: 'break-word'
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                  {isMe && config.showReadReceipts && msg.read && (
                    <div className={`text-[11px] ${secondaryTextColor} text-right mt-1 pr-1`}>
                      Seen
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className={`px-4 py-3 border-t ${config.darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className={`flex items-center gap-3 px-4 py-2 rounded-full ${config.darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
          <Camera className={`w-5 h-5 text-blue-500`} />
          <input
            type="text"
            placeholder="Message..."
            className={`flex-1 bg-transparent outline-none text-sm ${textColor}`}
            disabled
          />
          <Mic className={`w-5 h-5 ${secondaryTextColor}`} />
          <ImageIcon className={`w-5 h-5 ${secondaryTextColor}`} />
          <Smile className={`w-5 h-5 ${secondaryTextColor}`} />
        </div>
      </div>
    </div>
  );
};

export default InstagramChat;
