import React, { useState } from 'react';
import ControlPanel from '../components/ControlPanel';
import PhonePreview from '../components/PhonePreview';
import ConfigPanel from '../components/ConfigPanel';
import { MessageSquare } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const ChatMaker = () => {
  const [platform, setPlatform] = useState('instagram');
  const [messages, setMessages] = useState([]);
  const [persons, setPersons] = useState({
    me: {
      name: 'You',
      username: 'your_username',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=me',
      verified: false
    },
    other: {
      name: 'John Doe',
      username: 'john_doe123',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
      verified: false,
      followers: '2.5K',
      posts: '11'
    }
  });
  
  const [deviceConfig, setDeviceConfig] = useState({
    layout: 'android', // android | iphone
    network: '5g', // 5g | 4g | 3g | 2g | wifi
    time: '10:04',
    hourFormat: '12', // 12 | 24
    battery: 50,
    batteryStyle: 'horizontal', // horizontal | vertical-1 | vertical-2
    showPercentage: true,
    hideHeader: false,
    hideFooter: false,
    dualSim: false
  });
  
  const [chatConfig, setChatConfig] = useState({
    verifiedBadge: false,
    viewProfile: true,
    storyStatus: false,
    activeNow: true,
    darkMode: false,
    followStatus: 'both' // both | none | you | they
  });

  const addMessage = (message) => {
    setMessages([...messages, { ...message, id: Date.now() }]);
  };

  const updateMessage = (id, updatedMessage) => {
    setMessages(messages.map(msg => msg.id === id ? { ...msg, ...updatedMessage } : msg));
  };

  const deleteMessage = (id) => {
    setMessages(messages.filter(msg => msg.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Fake Chat Maker
                </h1>
                <p className="text-xs text-slate-500">Create realistic chat screenshots</p>
              </div>
            </div>
            <div className="text-sm text-slate-500">
              For entertainment purposes only
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1800px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Control Panel - Left */}
          <div className="lg:col-span-3">
            <ControlPanel
              platform={platform}
              setPlatform={setPlatform}
              persons={persons}
              setPersons={setPersons}
              onAddMessage={addMessage}
              messages={messages}
            />
          </div>

          {/* Phone Preview - Center */}
          <div className="lg:col-span-6">
            <PhonePreview
              platform={platform}
              messages={messages}
              persons={persons}
              deviceConfig={deviceConfig}
              chatConfig={chatConfig}
              onUpdateMessage={updateMessage}
              onDeleteMessage={deleteMessage}
            />
          </div>

          {/* Configuration Panel - Right */}
          <div className="lg:col-span-3">
            <ConfigPanel
              deviceConfig={deviceConfig}
              setDeviceConfig={setDeviceConfig}
              chatConfig={chatConfig}
              setChatConfig={setChatConfig}
              persons={persons}
              setPersons={setPersons}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMaker;
