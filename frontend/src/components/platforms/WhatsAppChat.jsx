import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Phone, Video, Search, MoreVertical, Smile, Paperclip, Mic } from 'lucide-react';

const WhatsAppChat = ({ messages, persons, config, onDeleteMessage }) => {
  const bgColor = config.darkMode ? 'bg-[#0b141a]' : 'bg-[#efeae2]';
  const headerBg = config.darkMode ? 'bg-[#1f2c33]' : 'bg-[#008069]';
  const bubbleBgMe = config.darkMode ? 'bg-[#005c4b]' : 'bg-[#d9fdd3]';
  const bubbleBgOther = config.darkMode ? 'bg-[#1f2c33]' : 'bg-white';
  const textColor = config.darkMode ? 'text-gray-200' : 'text-gray-800';

  return (
    <div className={`h-full flex flex-col ${bgColor}`}>
      {/* Status Bar */}
      {config.statusBar && (
        <div className={`${headerBg} px-6 py-2 flex items-center justify-between text-xs text-white`}>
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
      <div className={`${headerBg} px-4 py-3 flex items-center justify-between text-white`}>
        <div className="flex items-center gap-3 flex-1">
          <Avatar className="w-9 h-9">
            <AvatarImage src={persons.other.avatar} />
            <AvatarFallback>{persons.other.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold text-sm">{persons.other.name}</div>
            <div className="text-xs opacity-80">online</div>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <Video className="w-5 h-5" />
          <Phone className="w-5 h-5" />
          <MoreVertical className="w-5 h-5" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2" style={{
        backgroundImage: config.darkMode 
          ? 'none'
          : `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4d4d4' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}>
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
                  <div className="text-center my-3">
                    <span className={`text-xs px-3 py-1 rounded-md ${
                      config.darkMode ? 'bg-[#1f2c33] text-gray-300' : 'bg-white/80 text-gray-600'
                    }`}>
                      {msg.timestamp}
                    </span>
                  </div>
                )}
                <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className="max-w-[80%]">
                    <div
                      className={`px-3 py-2 rounded-lg shadow-sm ${
                        isMe ? bubbleBgMe : bubbleBgOther
                      }`}
                      style={{
                        borderTopLeftRadius: !isMe ? '0' : '8px',
                        borderTopRightRadius: isMe ? '0' : '8px'
                      }}
                    >
                      <div className={textColor} style={{ fontSize: `${config.textSize}px` }}>
                        {msg.text}
                      </div>
                      <div className="flex items-center justify-end gap-1 mt-1">
                        <span className="text-[10px] opacity-60">{msg.timestamp}</span>
                        {isMe && config.showReadReceipts && (
                          <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M12.354 4.354a.5.5 0 00-.708-.708L5 10.293 1.854 7.146a.5.5 0 10-.708.708l3.5 3.5a.5.5 0 00.708 0l7-7zm-4.208 7l-.896-.897.707-.707.543.543 6.646-6.647a.5.5 0 01.708.708l-7 7a.5.5 0 01-.708 0z"/>
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Input Area */}
      <div className={`px-2 py-2 ${config.darkMode ? 'bg-[#1f2c33]' : 'bg-[#f0f2f5]'}`}>
        <div className="flex items-center gap-2">
          <div className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-full ${
            config.darkMode ? 'bg-[#2a3942]' : 'bg-white'
          }`}>
            <Smile className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Message"
              className={`flex-1 bg-transparent outline-none text-sm ${textColor}`}
              disabled
            />
            <Paperclip className="w-5 h-5 text-gray-400" />
          </div>
          <button className="w-10 h-10 rounded-full bg-[#008069] flex items-center justify-center">
            <Mic className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppChat;
