import React from 'react';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { Input } from './ui/input';
import { Settings, Moon, Sun } from 'lucide-react';

const ConfigPanel = ({ config, setConfig }) => {
  const updateConfig = (key, value) => {
    setConfig({ ...config, [key]: value });
  };

  return (
    <div className="space-y-4">
      <Card className="p-6 shadow-lg border-slate-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Preview Settings
        </h3>

        <div className="space-y-6">
          {/* Dark Mode */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {config.darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <Label>Dark Mode</Label>
            </div>
            <Switch
              checked={config.darkMode}
              onCheckedChange={(checked) => updateConfig('darkMode', checked)}
            />
          </div>

          {/* Status Bar */}
          <div className="flex items-center justify-between">
            <Label>Status Bar</Label>
            <Switch
              checked={config.statusBar}
              onCheckedChange={(checked) => updateConfig('statusBar', checked)}
            />
          </div>

          {/* Battery Level */}
          {config.statusBar && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Battery Level</Label>
                <span className="text-sm text-slate-500">{config.battery}%</span>
              </div>
              <Slider
                value={[config.battery]}
                onValueChange={([value]) => updateConfig('battery', value)}
                min={0}
                max={100}
                step={5}
              />
            </div>
          )}

          {/* Time */}
          <div className="space-y-2">
            <Label>Time</Label>
            <Input
              type="time"
              value={config.time}
              onChange={(e) => updateConfig('time', e.target.value)}
            />
          </div>

          {/* Show Read Receipts */}
          <div className="flex items-center justify-between">
            <Label>Read Receipts</Label>
            <Switch
              checked={config.showReadReceipts}
              onCheckedChange={(checked) => updateConfig('showReadReceipts', checked)}
            />
          </div>

          {/* Show Timestamps */}
          <div className="flex items-center justify-between">
            <Label>Timestamps</Label>
            <Switch
              checked={config.showTimestamps}
              onCheckedChange={(checked) => updateConfig('showTimestamps', checked)}
            />
          </div>

          {/* Text Size */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Text Size</Label>
              <span className="text-sm text-slate-500">{config.textSize}px</span>
            </div>
            <Slider
              value={[config.textSize]}
              onValueChange={([value]) => updateConfig('textSize', value)}
              min={12}
              max={18}
              step={1}
            />
          </div>
        </div>
      </Card>

      {/* Tips */}
      <Card className="p-6 shadow-lg border-slate-200 bg-gradient-to-br from-purple-50 to-pink-50">
        <h3 className="text-sm font-semibold mb-3 text-purple-900">💡 Tips</h3>
        <ul className="text-xs text-slate-600 space-y-2">
          <li>• Click "Add Message" to create new chat bubbles</li>
          <li>• Customize avatars with any image URL</li>
          <li>• Adjust timestamps for realistic conversations</li>
          <li>• Download in high quality for sharing</li>
          <li>• For entertainment purposes only!</li>
        </ul>
      </Card>
    </div>
  );
};

export default ConfigPanel;
