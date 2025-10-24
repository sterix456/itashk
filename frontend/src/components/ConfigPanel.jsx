import React from 'react';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Settings, Smartphone, MessageCircle } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';

const ConfigPanel = ({ deviceConfig, setDeviceConfig, chatConfig, setChatConfig, persons, setPersons }) => {
  const updateDeviceConfig = (key, value) => {
    setDeviceConfig({ ...deviceConfig, [key]: value });
  };

  const updateChatConfig = (key, value) => {
    setChatConfig({ ...chatConfig, [key]: value });
  };

  const updatePerson = (person, key, value) => {
    setPersons({
      ...persons,
      [person]: { ...persons[person], [key]: value }
    });
  };

  return (
    <div className="space-y-4">
      <Card className="p-6 shadow-lg border-slate-200">
        <Tabs defaultValue="display" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="display" className="text-sm">
              <Smartphone className="w-4 h-4 mr-2" />
              Display
            </TabsTrigger>
            <TabsTrigger value="chat" className="text-sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat
            </TabsTrigger>
          </TabsList>

          {/* Display Settings */}
          <TabsContent value="display" className="space-y-4 mt-4">
            {/* Layout */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Layout</Label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => updateDeviceConfig('layout', 'android')}
                  className={`p-2 text-sm rounded-lg border-2 transition-all ${
                    deviceConfig.layout === 'android'
                      ? 'border-purple-500 bg-purple-50 text-purple-700 font-medium'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  Android
                </button>
                <button
                  onClick={() => updateDeviceConfig('layout', 'iphone')}
                  className={`p-2 text-sm rounded-lg border-2 transition-all ${
                    deviceConfig.layout === 'iphone'
                      ? 'border-purple-500 bg-purple-50 text-purple-700 font-medium'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  iPhone
                </button>
              </div>
            </div>

            {/* Network */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Network</Label>
              <Select value={deviceConfig.network} onValueChange={(value) => updateDeviceConfig('network', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5g">5G</SelectItem>
                  <SelectItem value="4g">4G</SelectItem>
                  <SelectItem value="3g">3G</SelectItem>
                  <SelectItem value="2g">2G</SelectItem>
                  <SelectItem value="wifi">WiFi</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Time */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Time</Label>
              <div className="flex gap-2">
                <Input
                  type="time"
                  value={deviceConfig.time}
                  onChange={(e) => updateDeviceConfig('time', e.target.value)}
                  className="flex-1"
                />
                <Select value={deviceConfig.hourFormat} onValueChange={(value) => updateDeviceConfig('hourFormat', value)}>
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12">12h</SelectItem>
                    <SelectItem value="24">24h</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Battery Options */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Battery Style</Label>
              <Select value={deviceConfig.batteryStyle} onValueChange={(value) => updateDeviceConfig('batteryStyle', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="horizontal">Horizontal</SelectItem>
                  <SelectItem value="vertical-1">Vertical 1</SelectItem>
                  <SelectItem value="vertical-2">Vertical 2</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Battery Percentage */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm font-medium">Battery Level</Label>
                <span className="text-sm text-slate-500">{deviceConfig.battery}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={deviceConfig.battery}
                onChange={(e) => updateDeviceConfig('battery', parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Toggles */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm">Show Percentage</Label>
                <Switch
                  checked={deviceConfig.showPercentage}
                  onCheckedChange={(checked) => updateDeviceConfig('showPercentage', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">Hide Header</Label>
                <Switch
                  checked={deviceConfig.hideHeader}
                  onCheckedChange={(checked) => updateDeviceConfig('hideHeader', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">Hide Footer</Label>
                <Switch
                  checked={deviceConfig.hideFooter}
                  onCheckedChange={(checked) => updateDeviceConfig('hideFooter', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">Dual SIM</Label>
                <Switch
                  checked={deviceConfig.dualSim}
                  onCheckedChange={(checked) => updateDeviceConfig('dualSim', checked)}
                />
              </div>
            </div>
          </TabsContent>

          {/* Chat Settings */}
          <TabsContent value="chat" className="space-y-4 mt-4">
            {/* Profile Settings */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Profile Settings</Label>
              
              <div className="flex items-center justify-between">
                <Label className="text-sm">Verified Badge</Label>
                <Switch
                  checked={chatConfig.verifiedBadge}
                  onCheckedChange={(checked) => updateChatConfig('verifiedBadge', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label className="text-sm">View Profile</Label>
                <Switch
                  checked={chatConfig.viewProfile}
                  onCheckedChange={(checked) => updateChatConfig('viewProfile', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label className="text-sm">Story Status</Label>
                <Switch
                  checked={chatConfig.storyStatus}
                  onCheckedChange={(checked) => updateChatConfig('storyStatus', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label className="text-sm">Active Now</Label>
                <Switch
                  checked={chatConfig.activeNow}
                  onCheckedChange={(checked) => updateChatConfig('activeNow', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label className="text-sm">Dark Mode</Label>
                <Switch
                  checked={chatConfig.darkMode}
                  onCheckedChange={(checked) => updateChatConfig('darkMode', checked)}
                />
              </div>
            </div>

            {/* Follow Status */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Follow Status</Label>
              <Select value={chatConfig.followStatus} onValueChange={(value) => updateChatConfig('followStatus', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="both">You both follow each other</SelectItem>
                  <SelectItem value="none">You don't follow</SelectItem>
                  <SelectItem value="you">You follow them</SelectItem>
                  <SelectItem value="they">They follow you</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Person Details */}
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <Label className="text-sm font-medium">Person Details</Label>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={persons.other.avatar} />
                    <AvatarFallback>{persons.other.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <Input
                      placeholder="Name"
                      value={persons.other.name}
                      onChange={(e) => updatePerson('other', 'name', e.target.value)}
                      className="mb-2"
                    />
                    <Input
                      placeholder="Username"
                      value={persons.other.username}
                      onChange={(e) => updatePerson('other', 'username', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Followers"
                    value={persons.other.followers}
                    onChange={(e) => updatePerson('other', 'followers', e.target.value)}
                  />
                  <Input
                    placeholder="Posts"
                    value={persons.other.posts}
                    onChange={(e) => updatePerson('other', 'posts', e.target.value)}
                  />
                </div>

                <Input
                  placeholder="Avatar URL"
                  value={persons.other.avatar}
                  onChange={(e) => updatePerson('other', 'avatar', e.target.value)}
                  className="text-xs"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
};

export default ConfigPanel;
