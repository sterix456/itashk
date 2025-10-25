import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';

const InstagramChat = ({ messages, persons, deviceConfig, chatConfig }) => {
  const isDark = chatConfig?.darkMode || false;
  const bgColor = isDark ? 'bg-black' : 'bg-white';
  const textColor = isDark ? 'text-white' : 'text-[#262626]';
  const secondaryTextColor = isDark ? 'text-[#a8a8a8]' : 'text-[#8e8e8e]';
  const borderColor = isDark ? 'border-[#262626]' : 'border-[#dbdbdb]';

  const formatTime = (time) => {
    if (!deviceConfig) return time;
    if (deviceConfig.hourFormat === '24') return time;
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getFollowStatusText = () => {
    if (!chatConfig) return '';
    switch (chatConfig.followStatus) {
      case 'both': return `You both follow ${persons.other.username} and 40 others`;
      case 'none': return "You don't follow each other";
      case 'you': return `You follow ${persons.other.username}`;
      case 'they': return `${persons.other.name} follows you`;
      default: return '';
    }
  };

  return (
    <div className={`h-full flex flex-col ${bgColor} font-sans`}>
      {/* Status Bar */}
      {deviceConfig && !deviceConfig.hideHeader && (
        <div className={`px-6 py-2.5 flex items-center justify-between text-[11px] font-semibold ${textColor}`}>
          <span>{formatTime(deviceConfig.time)}</span>
          <div className="flex items-center gap-1.5">
            {/* Signal bars - iPhone style */}
            <svg className="w-4 h-3" viewBox="0 0 17 12" fill={isDark ? '#f5f5f5' : '#000000'}>
              <circle cx="1.5" cy="10.5" r="1.5"/>
              <circle cx="5.5" cy="10.5" r="1.5"/>
              <circle cx="5.5" cy="7.5" r="1.5"/>
              <circle cx="9.5" cy="10.5" r="1.5"/>
              <circle cx="9.5" cy="7.5" r="1.5"/>
              <circle cx="9.5" cy="4.5" r="1.5"/>
              <circle cx="13.5" cy="10.5" r="1.5"/>
              <circle cx="13.5" cy="7.5" r="1.5"/>
              <circle cx="13.5" cy="4.5" r="1.5"/>
              <circle cx="13.5" cy="1.5" r="1.5"/>
            </svg>
            <span className="text-[10px] tracking-tight font-medium">{deviceConfig.network?.toUpperCase()}</span>
            {/* Wifi icon - iPhone style */}
            <svg className="w-4 h-3" viewBox=\"0 0 16 12\" fill={isDark ? '#f5f5f5' : '#000000'}>
              <path d=\"M8 11.5C8.83 11.5 9.5 10.83 9.5 10C9.5 9.17 8.83 8.5 8 8.5C7.17 8.5 6.5 9.17 6.5 10C6.5 10.83 7.17 11.5 8 11.5Z\"/>
              <path d=\"M4.34 6.66C5.31 5.69 6.62 5.13 8 5.13C9.38 5.13 10.69 5.69 11.66 6.66L12.48 5.84C11.28 4.64 9.69 4 8 4C6.31 4 4.72 4.64 3.52 5.84L4.34 6.66Z\"/>
              <path d=\"M1.88 4.2C3.43 2.65 5.63 1.75 8 1.75C10.37 1.75 12.57 2.65 14.12 4.2L14.94 3.38C13.16 1.6 10.67 0.5 8 0.5C5.33 0.5 2.84 1.6 1.06 3.38L1.88 4.2Z\"/>
            </svg>
            {deviceConfig.showPercentage && (
              <span className="ml-0.5">{deviceConfig.battery}%</span>
            )}
            {/* Battery icon - iPhone style */}
            <svg className=\"w-6 h-2.5\" viewBox=\"0 0 25 12\" fill=\"none\">
              <rect x=\"0.5\" y=\"0.5\" width=\"20\" height=\"11\" rx=\"2.5\" stroke={isDark ? '#f5f5f5' : '#000000'} strokeWidth=\"1\" opacity=\"0.35\"/>
              <rect x=\"1.5\" y=\"1.5\" width={`${deviceConfig.battery * 0.18}`} height=\"9\" rx=\"1.5\" fill={deviceConfig.battery > 20 ? (isDark ? '#f5f5f5' : '#000000') : '#ff3b30'}/>
              <path d=\"M23 4C23 3.44772 23.4477 3 24 3C24.5523 3 25 3.44772 25 4V8C25 8.55228 24.5523 9 24 9C23.4477 9 23 8.55228 23 8V4Z\" fill={isDark ? '#f5f5f5' : '#000000'} opacity=\"0.4\"/>
            </svg>
          </div>
        </div>
      )}

      {/* Header */}
      <div className={`px-4 py-2 border-b ${borderColor} flex items-center justify-between`}>
        <div className="flex items-center gap-3 flex-1">
          {/* Back arrow */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isDark ? '#f5f5f5' : '#262626'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          
          <div className="flex items-center gap-2.5 flex-1">
            {/* Avatar with story ring */}
            <div className="relative">
              <Avatar className="w-8 h-8 ring-0 border-0">
                <AvatarImage src={persons.other.avatar} />
                <AvatarFallback className="text-xs">{persons.other.name[0]}</AvatarFallback>
              </Avatar>
              {chatConfig?.storyStatus && (
                <svg className="absolute -inset-0.5" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="18" fill="none" stroke="url(#gradient)" strokeWidth="2"/>
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f09433" />
                      <stop offset="25%" stopColor="#e6683c" />
                      <stop offset="50%" stopColor="#dc2743" />
                      <stop offset="75%" stopColor="#cc2366" />
                      <stop offset="100%" stopColor="#bc1888" />
                    </linearGradient>
                  </defs>
                </svg>
              )}
            </div>
            
            {/* Name and status */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <span className={`font-semibold text-sm truncate ${textColor}`}>
                  {persons.other.name}
                </span>
                {chatConfig?.verifiedBadge && (
                  <svg width="12" height="12" viewBox="0 0 40 40" fill="none">
                    <path fillRule="evenodd" clipRule="evenodd" d="M19.9998 1.66675L25.4582 9.06675L34.0415 11.2084L27.9165 18.7084L28.5415 27.5417L19.9998 24.0001L11.4582 27.5417L12.0832 18.7084L5.9582 11.2084L14.5415 9.06675L19.9998 1.66675Z" fill="#0095F6"/>
                    <path fillRule="evenodd" clipRule="evenodd" d="M17.5 22.5L13.75 18.75L12.5 20L17.5 25L27.5 15L26.25 13.75L17.5 22.5Z" fill="white"/>
                  </svg>
                )}
              </div>
              {chatConfig?.activeNow && (
                <div className={`text-[11px] ${secondaryTextColor}`}>Active 2h ago</div>
              )}
            </div>
          </div>
        </div>
        
        {/* Right icons */}
        <div className="flex items-center gap-5">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isDark ? '#f5f5f5' : '#262626'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isDark ? '#f5f5f5' : '#262626'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="23 7 16 12 23 17 23 7"/>
            <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isDark ? '#f5f5f5' : '#262626'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="16" x2="12" y2="12"/>
            <line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {chatConfig?.viewProfile && messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center space-y-4 max-w-xs px-4">
              <Avatar className="w-20 h-20 mx-auto">
                <AvatarImage src={persons.other.avatar} />
                <AvatarFallback className="text-xl">{persons.other.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <h3 className={`text-base font-semibold ${textColor}`}>{persons.other.name}</h3>
                  {chatConfig?.verifiedBadge && (
                    <svg width="14" height="14" viewBox="0 0 40 40">
                      <g>
                        <path d="M19.998.002c1.174 0 2.292.437 3.155 1.234l.156.15 3.642 3.892a1.5 1.5 0 0 0 .894.462l.139.01 5.28.239a4.5 4.5 0 0 1 4.24 3.836l.027.205.476 5.251a1.5 1.5 0 0 0 .39.912l.089.086 3.891 3.642a4.5 4.5 0 0 1 .072 6.155l-.15.156-3.892 3.642a1.5 1.5 0 0 0-.462.894l-.01.139-.239 5.28a4.5 4.5 0 0 1-3.836 4.24l-.205.027-5.251.476a1.5 1.5 0 0 0-.912.39l-.086.089-3.642 3.891a4.5 4.5 0 0 1-6.155.072l-.156-.15-3.642-3.892a1.5 1.5 0 0 0-.894-.462l-.139-.01-5.28-.239a4.5 4.5 0 0 1-4.24-3.836l-.027-.205-.476-5.251a1.5 1.5 0 0 0-.39-.912l-.089-.086-3.891-3.642a4.5 4.5 0 0 1-.072-6.155l.15-.156 3.892-3.642a1.5 1.5 0 0 0 .462-.894l.01-.139.239-5.28a4.5 4.5 0 0 1 3.836-4.24l.205-.027 5.251-.476a1.5 1.5 0 0 0 .912-.39l.086-.089 3.642-3.891A4.492 4.492 0 0 1 19.998.002z" fill="#0095f6"/>
                        <path d="M16.95 26.52a1.5 1.5 0 0 1-2.12 0l-4.77-4.77a1.5 1.5 0 0 1 2.12-2.12l3.71 3.71 9.63-9.63a1.5 1.5 0 0 1 2.12 2.12l-10.69 10.69z" fill="#fff"/>
                      </g>
                    </svg>
                  )}
                </div>
                <p className={`text-sm ${secondaryTextColor} mb-0.5`}>{persons.other.username}</p>
                <p className={`text-xs ${secondaryTextColor}`}>
                  {persons.other.followers} followers · {persons.other.posts} posts
                </p>
              </div>
              <p className={`text-xs ${secondaryTextColor} leading-tight`}>{getFollowStatusText()}</p>
              <button className="w-full py-2 px-4 bg-[#0095f6] text-white text-sm font-semibold rounded-lg hover:bg-[#0084d9] transition-colors">
                View Profile
              </button>
            </div>
          </div>
        ) : messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className={`text-center ${secondaryTextColor} text-sm`}>No messages yet</div>
          </div>
        ) : (
          <div className="space-y-1">
            {messages.map((msg, index) => {
              const isMe = msg.sender === 'me';
              const showTime = index === 0 || messages[index - 1].timestamp !== msg.timestamp;
              const showAvatar = !isMe && (index === messages.length - 1 || messages[index + 1]?.sender !== msg.sender);
              
              return (
                <div key={msg.id}>
                  {showTime && (
                    <div className={`text-center text-[11px] ${secondaryTextColor} font-medium my-3`}>
                      {msg.timestamp}
                    </div>
                  )}
                  <div className={`flex items-end gap-2 mb-0.5 ${isMe ? 'justify-end' : 'justify-start'}`}>
                    {!isMe && (
                      <div className="w-6 h-6 flex-shrink-0">
                        {showAvatar && (
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={persons.other.avatar} />
                            <AvatarFallback className="text-[9px]">{persons.other.name[0]}</AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    )}
                    <div className="flex items-end gap-1">
                      <div
                        className={`max-w-[240px] px-3 py-2 text-sm relative ${
                          isMe 
                            ? `bg-[#0095f6] text-white rounded-[18px] rounded-br-[4px]` 
                            : `${isDark ? 'bg-[#262626]' : 'bg-[#efefef]'} ${textColor} rounded-[18px] rounded-bl-[4px]`
                        }`}
                        style={{ 
                          lineHeight: '1.33',
                          wordBreak: 'break-word'
                        }}
                      >
                        {msg.text}
                        {/* Triangle tail */}
                        {isMe ? (
                          <div className="absolute -right-0.5 bottom-0 w-3 h-3 overflow-hidden">
                            <div className="w-2 h-2 bg-[#0095f6] rotate-45 transform origin-bottom-left translate-x-1 translate-y-0.5"></div>
                          </div>
                        ) : (
                          <div className="absolute -left-0.5 bottom-0 w-3 h-3 overflow-hidden">
                            <div className={`w-2 h-2 ${isDark ? 'bg-[#262626]' : 'bg-[#efefef]'} -rotate-45 transform origin-bottom-right -translate-x-1 translate-y-0.5`}></div>
                          </div>
                        )}
                      </div>
                      {/* Seen/Delivered indicators */}
                      {isMe && (
                        <div className="mb-1">
                          {msg.seen ? (
                            <Avatar className="w-3.5 h-3.5">
                              <AvatarImage src={persons.other.avatar} />
                              <AvatarFallback className="text-[6px]">{persons.other.name[0]}</AvatarFallback>
                            </Avatar>
                          ) : (
                            <div className="w-3.5 h-3.5 rounded-full border border-gray-400 flex items-center justify-center">
                              <svg width="8" height="6" viewBox="0 0 12 9" fill="none">
                                <path d="M1 4.5L4 7.5L11 1" stroke="#737373" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Input Area */}
      {deviceConfig && !deviceConfig.hideFooter && (
        <div className={`px-3 py-2 border-t ${borderColor}`}>
          <div className={`flex items-center gap-3 pl-3 pr-1.5 py-1.5 rounded-[20px] ${
            isDark ? 'bg-[#121212] border border-[#262626]' : 'border border-[#dbdbdb]'
          }`}>
            {/* Camera icon */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0095f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
            
            <input
              type="text"
              placeholder="Message..."
              className={`flex-1 bg-transparent outline-none text-sm ${textColor} placeholder-gray-400`}
              disabled
            />
            
            {/* Right icons */}
            <div className="flex items-center gap-3">
              {/* Microphone */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDark ? '#f5f5f5' : '#262626'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" y1="19" x2="12" y2="23"/>
                <line x1="8" y1="23" x2="16" y2="23"/>
              </svg>
              {/* Image */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDark ? '#f5f5f5' : '#262626'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
              {/* Sticker/Emoji */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDark ? '#f5f5f5' : '#262626'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                <line x1="9" y1="9" x2="9.01" y2="9"/>
                <line x1="15" y1="9" x2="15.01" y2="9"/>
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstagramChat;
