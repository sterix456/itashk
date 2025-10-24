import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Phone, Video, Info, Check } from 'lucide-react';

const InstagramChat = ({ messages, persons, deviceConfig, chatConfig }) => {
  const isDark = chatConfig.darkMode;
  const bgColor = isDark ? 'bg-black' : 'bg-white';
  const textColor = isDark ? 'text-white' : 'text-black';
  const secondaryTextColor = isDark ? 'text-gray-400' : 'text-gray-500';
  const borderColor = isDark ? 'border-[#262626]' : 'border-[#dbdbdb]';

  // Format time based on hour format
  const formatTime = (time) => {
    if (deviceConfig.hourFormat === '24') return time;
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  // Get network icon
  const getNetworkIcon = () => {
    const network = deviceConfig.network.toUpperCase();
    return (
      <span className="text-[11px] font-semibold tracking-wide">
        {network}
      </span>
    );
  };

  // Get follow status text
  const getFollowStatusText = () => {
    switch (chatConfig.followStatus) {
      case 'both': return `You both follow ${persons.other.username}`;
      case 'none': return "You don't follow each other";
      case 'you': return `You follow ${persons.other.username}`;
      case 'they': return `${persons.other.name} follows you`;
      default: return '';
    }
  };

  return (
    <div className={`h-full flex flex-col ${bgColor} relative`}>
      {/* Status Bar */}
      {!deviceConfig.hideHeader && (
        <div className={`px-5 py-2 flex items-center justify-between text-xs font-medium ${textColor}`}>
          <span className="font-semibold">{formatTime(deviceConfig.time)}</span>
          <div className="flex items-center gap-1.5">
            {/* Signal Strength */}
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
            {/* Network Type */}
            {getNetworkIcon()}
            {/* Battery */}
            {deviceConfig.showPercentage && (
              <span className="font-semibold">{deviceConfig.battery}%</span>
            )}
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <rect x="2" y="7" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              <rect x="3.5" y="8.5" width={`${deviceConfig.battery * 0.15}`} height="7" rx="1" fill="currentColor"/>
              <rect x="20" y="10" width="2" height="4" rx="0.5" fill="currentColor"/>
            </svg>
          </div>
        </div>
      )}

      {/* Header */}
      <div className={`px-4 py-2.5 border-b ${borderColor} flex items-center justify-between`}>
        <div className="flex items-center gap-3 flex-1">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={textColor}>
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div className="flex items-center gap-2 flex-1">
            <div className="relative">
              <Avatar className="w-8 h-8 ring-0">
                <AvatarImage src={persons.other.avatar} />
                <AvatarFallback>{persons.other.name[0]}</AvatarFallback>
              </Avatar>
              {chatConfig.storyStatus && (
                <div className="absolute inset-0 rounded-full border-2 border-pink-500"></div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <span className={`font-semibold text-sm truncate ${textColor}`}>
                  {persons.other.name}
                </span>
                {chatConfig.verifiedBadge && (
                  <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 40 40" fill="none">
                    <path d="M19.9998 1.66675L25.4582 9.06675L34.0415 11.2084L27.9165 18.7084L28.5415 27.5417L19.9998 24.0001L11.4582 27.5417L12.0832 18.7084L5.9582 11.2084L14.5415 9.06675L19.9998 1.66675Z" fill="#0095F6"/>
                    <path d="M17.5 22.5L13.75 18.75L12.5 20L17.5 25L27.5 15L26.25 13.75L17.5 22.5Z" fill="white"/>
                  </svg>
                )}
              </div>
              {chatConfig.activeNow && (
                <div className={`text-[11px] ${secondaryTextColor}`}>Active now</div>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Phone className={`w-5 h-5 ${textColor}`} strokeWidth={2} />
          <Video className={`w-5 h-5 ${textColor}`} strokeWidth={2} />
          <Info className={`w-5 h-5 ${textColor}`} strokeWidth={2} />
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {chatConfig.viewProfile && messages.length === 0 && (
          <div className="h-full flex items-center justify-center">
            <div className="text-center space-y-4 max-w-xs">
              <Avatar className="w-24 h-24 mx-auto">
                <AvatarImage src={persons.other.avatar} />
                <AvatarFallback className="text-2xl">{persons.other.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <h3 className={`text-base font-semibold ${textColor}`}>{persons.other.name}</h3>
                  {chatConfig.verifiedBadge && (
                    <svg className="w-4 h-4" viewBox="0 0 40 40" fill="none">
                      <path d="M19.9998 1.66675L25.4582 9.06675L34.0415 11.2084L27.9165 18.7084L28.5415 27.5417L19.9998 24.0001L11.4582 27.5417L12.0832 18.7084L5.9582 11.2084L14.5415 9.06675L19.9998 1.66675Z" fill="#0095F6"/>
                      <path d="M17.5 22.5L13.75 18.75L12.5 20L17.5 25L27.5 15L26.25 13.75L17.5 22.5Z" fill="white"/>
                    </svg>
                  )}
                </div>
                <p className={`text-sm ${secondaryTextColor} mb-1`}>{persons.other.username}</p>
                <p className={`text-xs ${secondaryTextColor}`}>
                  {persons.other.followers} followers · {persons.other.posts} posts
                </p>
              </div>
              <p className={`text-xs ${secondaryTextColor}`}>{getFollowStatusText()}</p>
              <button className="w-full py-2 px-4 bg-[#0095F6] text-white text-sm font-semibold rounded-lg">
                View Profile
              </button>
            </div>
          </div>
        )}

        {messages.length > 0 && (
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
                          <Avatar className="w-6 h-6 ring-0">
                            <AvatarImage src={persons.other.avatar} />
                            <AvatarFallback className="text-[10px]">{persons.other.name[0]}</AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    )}
                    <div
                      className={`max-w-[60%] px-3 py-2 text-sm ${
                        isMe 
                          ? `bg-[#0095F6] text-white rounded-[18px] rounded-br-[4px]` 
                          : `${isDark ? 'bg-[#262626]' : 'bg-[#efefef]'} ${textColor} rounded-[18px] rounded-bl-[4px]`
                      }`}
                      style={{ 
                        lineHeight: '1.4',
                        wordBreak: 'break-word'
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                  {isMe && msg.seen && (
                    <div className={`text-[10px] ${secondaryTextColor} text-right mt-0.5 pr-1`}>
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
      {!deviceConfig.hideFooter && (
        <div className={`px-4 py-2.5 border-t ${borderColor}`}>
          <div className={`flex items-center gap-3 px-4 py-2.5 rounded-[22px] ${
            isDark ? 'bg-[#121212] border border-[#262626]' : 'bg-white border border-[#dbdbdb]'
          }`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
              <circle cx="12" cy="12" r="10" stroke="#0095F6" strokeWidth="2"/>
              <circle cx="12" cy="12" r="2" fill="#0095F6"/>
              <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#0095F6" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              placeholder="Message..."
              className={`flex-1 bg-transparent outline-none text-sm ${textColor} placeholder-gray-400`}
              disabled
            />
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={`${secondaryTextColor} flex-shrink-0`}>
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9h2v2H7zm8 0h2v2h-2zm-4 0h2v2h-2z" fill="currentColor"/>
            </svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={`${secondaryTextColor} flex-shrink-0`}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor"/>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstagramChat;
