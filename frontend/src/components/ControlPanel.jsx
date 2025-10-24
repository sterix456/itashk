import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { MessageCircle, User, Image as ImageIcon, Mic } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

const ControlPanel = ({ platform, setPlatform, persons, setPersons, onAddMessage, messages }) => {
  const [messageType, setMessageType] = useState('text');
  const [sender, setSender] = useState('other');
  const [messageText, setMessageText] = useState('');
  const [timestamp, setTimestamp] = useState('12:00');
  const [seen, setSeen] = useState(false);

  const platforms = [
    { id: 'instagram', name: 'Instagram', icon: '📷', gradient: 'from-purple-500 to-pink-500' },
    { id: 'whatsapp', name: 'WhatsApp', icon: '💬', gradient: 'from-green-500 to-emerald-500' },
    { id: 'imessage', name: 'iMessage', icon: '💭', gradient: 'from-blue-500 to-cyan-500' },
    { id: 'messenger', name: 'Messenger', icon: '⚡', gradient: 'from-blue-600 to-purple-600' }
  ];

  const handleAddMessage = () => {
    if (!messageText.trim()) {
      toast.error('Please enter a message');
      return;
    }

    onAddMessage({
      sender,
      text: messageText,
      timestamp,
      type: messageType,
      seen: sender === 'me' ? seen : false
    });

    setMessageText('');
    toast.success('Message added!');
  };

  const updatePersonAvatar = (person, avatarUrl) => {
    setPersons({
      ...persons,
      [person]: { ...persons[person], avatar: avatarUrl }
    });
  };

  const updatePersonName = (person, name) => {
    setPersons({
      ...persons,
      [person]: { ...persons[person], name }
    });
  };

  return (
    <div className="space-y-4">
      {/* Platform Selection */}
      <Card className="p-6 shadow-lg border-slate-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <MessageCircle className="w-5 h-5" />
          Select Platform
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {platforms.map((p) => (
            <button
              key={p.id}
              onClick={() => setPlatform(p.id)}
              className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                platform === p.id
                  ? `border-transparent bg-gradient-to-br ${p.gradient} text-white shadow-lg scale-105`
                  : 'border-slate-200 hover:border-slate-300 bg-white hover:shadow-md'
              }`}
            >
              <div className="text-2xl mb-1">{p.icon}</div>
              <div className={`text-xs font-medium ${
                platform === p.id ? 'text-white' : 'text-slate-700'
              }`}>
                {p.name}
              </div>
            </button>
          ))}
        </div>
      </Card>

      {/* Add Message */}
      <Card className="p-6 shadow-lg border-slate-200">
        <h3 className="text-lg font-semibold mb-4">Add Message</h3>
        
        <div className="space-y-4">
          {/* Sender Selection */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Sender</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={sender === 'me' ? 'default' : 'outline'}
                onClick={() => setSender('me')}
                className="w-full"
              >
                Me
              </Button>
              <Button
                variant={sender === 'other' ? 'default' : 'outline'}
                onClick={() => setSender('other')}
                className="w-full"
              >
                {persons.other.name}
              </Button>
            </div>
          </div>

          {/* Message Text */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Message</Label>
            <Textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Type your message..."
              className="resize-none"
              rows={3}
            />
          </div>

          {/* Timestamp */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Time</Label>
            <Input
              type="time"
              value={timestamp}
              onChange={(e) => setTimestamp(e.target.value)}
            />
          </div>

          {/* Seen Status (only for "me" sender) */}
          {sender === 'me' && (
            <div className="flex items-center justify-between">
              <Label className="text-sm">Seen</Label>
              <input
                type="checkbox"
                checked={seen}
                onChange={(e) => setSeen(e.target.checked)}
                className="w-4 h-4"
              />
            </div>
          )}

          {/* Add Button */}
          <Button
            onClick={handleAddMessage}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            Add Message
          </Button>
        </div>
      </Card>

      {/* Persons Configuration */}
      <Card className="p-6 shadow-lg border-slate-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <User className="w-5 h-5" />
          Persons
        </h3>
        
        <div className="space-y-4">
          {['me', 'other'].map((person) => (
            <div key={person} className="space-y-3 p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12 border-2 border-white shadow-md">
                  <AvatarImage src={persons[person].avatar} />
                  <AvatarFallback>{persons[person].name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Label className="text-xs text-slate-500 uppercase">
                    {person === 'me' ? 'You' : 'Other Person'}
                  </Label>
                  <Input
                    value={persons[person].name}
                    onChange={(e) => updatePersonName(person, e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
              <div>
                <Label className="text-xs text-slate-500 mb-1 block">Avatar URL</Label>
                <Input
                  value={persons[person].avatar}
                  onChange={(e) => updatePersonAvatar(person, e.target.value)}
                  placeholder="https://..."
                  className="text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ControlPanel;
