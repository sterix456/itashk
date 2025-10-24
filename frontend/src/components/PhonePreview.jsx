import React, { useRef } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Download, Trash2, GripVertical } from 'lucide-react';
import InstagramChat from './platforms/InstagramChat';
import WhatsAppChat from './platforms/WhatsAppChat';
import IMessageChat from './platforms/IMessageChat';
import MessengerChat from './platforms/MessengerChat';
import html2canvas from 'html2canvas';
import { toast } from 'sonner';

const PhonePreview = ({ platform, messages, persons, config, onUpdateMessage, onDeleteMessage, onReorderMessages }) => {
  const previewRef = useRef(null);

  const handleDownload = async () => {
    if (!previewRef.current) return;

    try {
      toast.info('Generating screenshot...');
      
      // Wait a bit for all fonts and images to load
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const canvas = await html2canvas(previewRef.current, {
        scale: 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        logging: false,
        width: 375,
        height: 667,
        windowWidth: 375,
        windowHeight: 667,
        imageTimeout: 0,
        removeContainer: true,
        onclone: (clonedDoc) => {
          // Ensure all text is rendered properly
          const clonedElement = clonedDoc.querySelector('[data-html2canvas-clone]');
          if (clonedElement) {
            clonedElement.style.transform = 'none';
            clonedElement.style.position = 'relative';
          }
        }
      });

      const link = document.createElement('a');
      link.download = `${platform}-chat-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();
      
      toast.success('Screenshot downloaded!');
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Failed to download screenshot');
    }
  };

  const renderPlatformChat = () => {
    const commonProps = { messages, persons, deviceConfig, chatConfig, onDeleteMessage };
    
    switch (platform) {
      case 'instagram':
        return <InstagramChat {...commonProps} />;
      case 'whatsapp':
        return <WhatsAppChat {...commonProps} />;
      case 'imessage':
        return <IMessageChat {...commonProps} />;
      case 'messenger':
        return <MessengerChat {...commonProps} />;
      default:
        return <InstagramChat {...commonProps} />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Download Button */}
      <div className="flex justify-center">
        <Button
          onClick={handleDownload}
          size="lg"
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg"
        >
          <Download className="w-4 h-4 mr-2" />
          Download Screenshot
        </Button>
      </div>

      {/* Phone Container */}
      <div className="flex justify-center">
        <div className="relative">
          {/* Phone Frame */}
          <div className="bg-slate-900 rounded-[3rem] p-3 shadow-2xl">
            {/* Screen */}
            <div className="bg-white rounded-[2.5rem] overflow-hidden">
              <div 
                ref={previewRef} 
                className="w-[375px] h-[667px] overflow-hidden"
                style={{ 
                  position: 'relative',
                  transformOrigin: 'top left'
                }}
              >
                {renderPlatformChat()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Message List */}
      {messages.length > 0 && (
        <Card className="p-6 shadow-lg border-slate-200">
          <h3 className="text-lg font-semibold mb-4">Messages ({messages.length})</h3>
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {messages.map((msg, index) => (
              <div
                key={msg.id}
                className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <GripVertical className="w-4 h-4 text-slate-400 cursor-move" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-slate-500 font-medium">
                    {msg.sender === 'me' ? persons.me.name : persons.other.name} • {msg.timestamp}
                  </div>
                  <div className="text-sm text-slate-700 truncate">{msg.text}</div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDeleteMessage(msg.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default PhonePreview;
