import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { ChevronLeft, Video, Info } from 'lucide-react';

const IMessageChat = ({ messages, persons, deviceConfig, chatConfig }) => {
  const isDark = chatConfig?.darkMode || false;
  const bgColor = isDark ? 'bg-black' : 'bg-white';
  const textColor = isDark ? 'text-white' : 'text-black';
  const bubbleBgMe = 'bg-[#007aff]';
  const bubbleBgOther = isDark ? 'bg-[#3a3a3c]' : 'bg-[#e5e5ea]';
  const bubbleTextOther = isDark ? 'text-white' : 'text-black';

  return (
    <div className={`h-full flex flex-col ${bgColor}`}>
      {/* Status Bar */}
      {deviceConfig && !deviceConfig.hideHeader && (
        <div className={`px-6 py-2 flex items-center justify-between text-xs ${textColor}`}>
          <span>{deviceConfig.time}</span>
          <div className="flex items-center gap-1">
            <span>{deviceConfig.battery}%</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className={`px-4 py-3 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'} flex items-center justify-between`}>
        <div className="flex items-center gap-3 flex-1">
          <ChevronLeft className={`w-6 h-6 text-[#007aff]`} />
          <Avatar className="w-8 h-8">
            <AvatarImage src={persons.other.avatar} />
            <AvatarFallback>{persons.other.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 text-center">
            <div className={`font-semibold text-sm ${textColor}`}>{persons.other.name}</div>
          </div>
          <Video className={`w-5 h-5 text-[#007aff]`} />
          <Info className={`w-5 h-5 text-[#007aff]`} />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">💬</div>
              <p className={`${textColor} opacity-60`}>No messages yet</p>
            </div>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isMe = msg.sender === 'me';
            const showTime = index === 0 || messages[index - 1].timestamp !== msg.timestamp;
            
            return (
              <div key={msg.id}>
                {showTime && (
                  <div className="text-center text-xs text-gray-400 my-3">
                    {msg.timestamp}
                  </div>
                )}
                <div className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
                  {!isMe && (
                    <Avatar className="w-6 h-6">
                      <AvatarImage src={persons.other.avatar} />
                      <AvatarFallback>{persons.other.name[0]}</AvatarFallback>
                    </Avatar>
                  )}
                  <div className="max-w-[70%]">
                    <div
                      className={`px-4 py-2 rounded-3xl ${
                        isMe ? `${bubbleBgMe} text-white` : `${bubbleBgOther} ${bubbleTextOther}`
                      }`}
                      style={{ fontSize: '14px', lineHeight: '1.4' }}
                    >
                      {msg.text}
                    </div>
                    {isMe && msg.seen && (
                      <div className="text-xs text-gray-400 text-right mt-1">Delivered</div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Input Area */}
      {deviceConfig && !deviceConfig.hideFooter && (
        <div className={`px-4 py-3 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
          <div className={`flex items-center gap-3 px-4 py-2 rounded-full ${
            isDark ? 'bg-[#3a3a3c]' : 'bg-[#f2f2f7]'
          }`}>
            <button className="text-[#007aff] text-xl">+</button>
            <input
              type="text"
              placeholder="iMessage"
              className={`flex-1 bg-transparent outline-none text-sm ${textColor}`}
              disabled
            />
            <button className="text-[#007aff]">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IMessageChat;
