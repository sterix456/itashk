import React, { useState } from 'react';
import ControlPanel from '../components/ControlPanel';
import PhonePreview from '../components/PhonePreview';
import ConfigPanel from '../components/ConfigPanel';
import { MessageSquare } from 'lucide-react';

const ChatMaker = () => {
  const [platform, setPlatform] = useState('instagram');
  const [messages, setMessages] = useState([]);
  const [persons, setPersons] = useState({
    me: {
      name: 'Me',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=me'
    },
    other: {
      name: 'Sarah',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah'
    }
  });
  const [config, setConfig] = useState({
    statusBar: true,
    battery: 80,
    time: '15:18',
    darkMode: false,
    showReadReceipts: true,
    showTimestamps: true,
    textSize: 14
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

  const reorderMessages = (startIndex, endIndex) => {
    const result = Array.from(messages);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    setMessages(result);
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
            />
          </div>

          {/* Phone Preview - Center */}
          <div className="lg:col-span-6">
            <PhonePreview
              platform={platform}
              messages={messages}
              persons={persons}
              config={config}
              onUpdateMessage={updateMessage}
              onDeleteMessage={deleteMessage}
              onReorderMessages={reorderMessages}
            />
          </div>

          {/* Configuration Panel - Right */}
          <div className="lg:col-span-3">
            <ConfigPanel
              config={config}
              setConfig={setConfig}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMaker;
