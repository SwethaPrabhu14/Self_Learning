import { Brain, Send, Zap, Trash2, Car, Info, Plus, Clock, Mic, Upload, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useRef, useEffect } from 'react';

interface AIInsight {
  id: string;
  type: 'prediction' | 'optimization' | 'behavior' | 'efficiency';
  title: string;
  description: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
}

interface AIInsightsProps {
  insights: AIInsight[];
  drivingEfficiency: number;
  fuelEfficiency: number;
  predictiveAlerts: string[];
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

interface ConversationHistory {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

interface VehicleKnowledge {
  category: string;
  information: string;
}

const vehicleKnowledge: { [key: string]: VehicleKnowledge } = {
  'engine': {
    category: 'Engine Information',
    information: 'Your vehicle features a 2.0L turbocharged engine with 256 HP. Running temperature: 90°C. Oil level: Good. Check engine lights: None.'
  },
  'transmission': {
    category: 'Transmission',
    information: 'Automatic 8-speed transmission. Current gear: Optimized for efficiency. Fluid level: Good. Last serviced: 5000 km ago.'
  },
  'battery': {
    category: 'Battery Status',
    information: 'Battery voltage: 12.6V (Healthy). Charge level: 100%. Battery health: Excellent. Expected lifespan: 3-4 years.'
  },
  'tire': {
    category: 'Tire Information',
    information: 'Front tires: Pressure 32 PSI (Optimal). Rear tires: Pressure 35 PSI (Optimal). Tread depth: 7mm (Good). Alignment: Perfect.'
  },
  'brake': {
    category: 'Brake System',
    information: 'Brake pads thickness: 8mm (Good condition). Fluid level: Full. Brake performance: Excellent. ABS system: Functional.'
  },
  'suspension': {
    category: 'Suspension System',
    information: 'Suspension type: Independent double wishbone. Height: Optimal. Damping: Balanced. No abnormal sounds detected.'
  },
  'fuel': {
    category: 'Fuel System',
    information: 'Fuel tank capacity: 55 liters. Current level: 45 liters (82%). Fuel type: Premium Grade 91 RON. Fuel filter: Clean.'
  },
  'cooling': {
    category: 'Cooling System',
    information: 'Coolant level: Full. Temperature: 90°C (Normal). Radiator: Clean and efficient. Thermostat: Working properly.'
  },
  'electrical': {
    category: 'Electrical System',
    information: 'Alternator output: Stable. Battery charging: Normal. All electrical components: Functional. Light system: All operational.'
  },
  'emission': {
    category: 'Emission Control',
    information: 'Catalyst converter: Healthy. Emission level: Within standards. DPF status: Clean. NO₂ emissions: Low.'
  }
};

const aiResponses: { [key: string]: string } = {
  'vehicle': 'Your vehicle is a 2025 Premium Sports Sedan with advanced safety features. What specific vehicle information would you like? Ask about engine, transmission, battery, tires, brakes, suspension, fuel, cooling, electrical, or emissions.',
  'engine': vehicleKnowledge['engine'].information,
  'transmission': vehicleKnowledge['transmission'].information,
  'battery': vehicleKnowledge['battery'].information,
  'tire': vehicleKnowledge['tire'].information,
  'brake': vehicleKnowledge['brake'].information,
  'suspension': vehicleKnowledge['suspension'].information,
  'fuel': vehicleKnowledge['fuel'].information,
  'cooling': vehicleKnowledge['cooling'].information,
  'electrical': vehicleKnowledge['electrical'].information,
  'emission': vehicleKnowledge['emission'].information,
  'efficiency': 'Your current driving efficiency is optimal. Keep maintaining steady speeds and smooth acceleration.',
  'mpg': 'Your fuel efficiency is excellent! Continue your current driving patterns to maximize MPG.',
  'route': 'I recommend taking Highway 101 to save 12 minutes on your journey.',
  'speed': 'Try to maintain speeds between 55-65 mph for best fuel economy.',
  'acceleration': 'Reduce rapid acceleration by 15% to improve efficiency and reduce fuel consumption.',
  'maintenance': 'Your vehicle is in good condition. Next service recommended in 500 km.',
  'weather': 'Weather conditions are optimal for driving. Safe travels!',
  'traffic': 'Light traffic detected on your route. Expected arrival on time.',
  'default': 'I\'m your AI driving assistant. Ask me about vehicle information like engine, transmission, battery, or tires. I can also help with efficiency, maintenance, and driving tips!'
};

const getAIResponse = (userMessage: string): string => {
  const message = userMessage.toLowerCase();
  
  for (const [key, response] of Object.entries(aiResponses)) {
    if (message.includes(key)) {
      return response;
    }
  }
  
  return aiResponses['default'];
};

export const AIInsights = ({ 
  insights, 
  drivingEfficiency, 
  fuelEfficiency, 
  predictiveAlerts 
}: AIInsightsProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedVehicleInfo, setSelectedVehicleInfo] = useState<VehicleKnowledge | null>(null);
  const [conversations, setConversations] = useState<ConversationHistory[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string>('');
  const [isListening, setIsListening] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize speech recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('');
        setInputValue(transcript);
      };
      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const createNewChat = () => {
    const newChatId = Date.now().toString();
    const newConversation: ConversationHistory = {
      id: newChatId,
      title: `Chat ${conversations.length + 1}`,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setConversations([newConversation, ...conversations]);
    setCurrentChatId(newChatId);
    setMessages([]);
    setSelectedVehicleInfo(null);
    setInputValue('');
    setShowHistory(false);
  };

  const switchChat = (chatId: string) => {
    const chat = conversations.find(c => c.id === chatId);
    if (chat) {
      setCurrentChatId(chatId);
      setMessages(chat.messages);
      setShowHistory(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputValue,
      timestamp: new Date()
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    
    const lowerInput = inputValue.toLowerCase();
    for (const [key, knowledge] of Object.entries(vehicleKnowledge)) {
      if (lowerInput.includes(key)) {
        setSelectedVehicleInfo(knowledge);
        break;
      }
    }

    setInputValue('');
    setIsLoading(true);

    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: getAIResponse(inputValue),
        timestamp: new Date()
      };
      
      const finalMessages = [...updatedMessages, aiResponse];
      setMessages(finalMessages);
      
      if (currentChatId) {
        setConversations(convs =>
          convs.map(conv =>
            conv.id === currentChatId
              ? { ...conv, messages: finalMessages, updatedAt: new Date() }
              : conv
          )
        );
      }
      
      setIsLoading(false);
    }, 600);
  };

  const handleVoiceInput = () => {
    if (recognitionRef.current) {
      if (isListening) {
        recognitionRef.current.stop();
        setIsListening(false);
      } else {
        recognitionRef.current.start();
        setIsListening(true);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fileName = file.name;
      setUploadedFile(fileName);
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        sender: 'user',
        text: `Uploaded file: ${fileName}`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, userMessage]);
      
      setTimeout(() => {
        const aiResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: `I've received your file "${fileName}". I can help you analyze it or answer questions about it. What would you like to know?`,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 500);
    }
  };

  const handleClearHistory = () => {
    setMessages([]);
    setSelectedVehicleInfo(null);
    setInputValue('');
    setUploadedFile(null);
  };

  const handleDeleteChat = (chatId: string) => {
    setConversations(convs => convs.filter(c => c.id !== chatId));
    if (currentChatId === chatId) {
      createNewChat();
    }
  };

  const quickQuestions = [
    { label: 'Engine', icon: '⚙️' },
    { label: 'Fuel System', icon: '⛽' },
    { label: 'Tires', icon: '🛞' },
    { label: 'Battery', icon: '🔋' }
  ];

  const handleQuickQuestion = (question: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: question,
      timestamp: new Date()
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    
    const lowerQuestion = question.toLowerCase();
    for (const [key, knowledge] of Object.entries(vehicleKnowledge)) {
      if (lowerQuestion.includes(key)) {
        setSelectedVehicleInfo(knowledge);
        break;
      }
    }

    setIsLoading(true);

    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: getAIResponse(question),
        timestamp: new Date()
      };
      
      const finalMessages = [...updatedMessages, aiResponse];
      setMessages(finalMessages);
      
      if (currentChatId) {
        setConversations(convs =>
          convs.map(conv =>
            conv.id === currentChatId
              ? { ...conv, messages: finalMessages, updatedAt: new Date() }
              : conv
          )
        );
      }
      
      setIsLoading(false);
    }, 600);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatChatTime = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 w-full h-full">
      {/* Chat Component */}
      <Card className="lg:col-span-2 dashboard-widget flex flex-col w-full h-full bg-gradient-to-br from-background to-secondary/20 dark:from-background dark:to-primary/5">
        {/* Header with Controls */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Brain className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-base font-bold">AI - Assistant</h3>
              <p className="text-xs text-muted-foreground">Powered By Swetha Prabakaran</p>
            </div>
          </div>
          
          {/* Control Buttons */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowHistory(!showHistory)}
              className="h-8 w-8 p-0 hover:bg-primary/10"
              title="Chat history"
            >
              <Clock className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={createNewChat}
              className="h-8 w-8 p-0 hover:bg-primary/10"
              title="New chat"
            >
              <Plus className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearHistory}
              className="h-8 w-8 p-0 hover:bg-destructive/10"
              title="Clear chat"
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </div>

        {/* History Panel */}
        {showHistory && (
          <div className="mb-4 p-3 bg-secondary/30 rounded-lg border border-border max-h-48 overflow-y-auto">
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-foreground">Chat History</h4>
              {conversations.length === 0 ? (
                <p className="text-xs text-muted-foreground">No previous chats</p>
              ) : (
                conversations.map(conv => (
                  <div key={conv.id} className="flex items-center justify-between p-2 bg-background rounded border border-border hover:border-primary/50 transition">
                    <button
                      onClick={() => switchChat(conv.id)}
                      className="flex-1 text-left"
                    >
                      <p className="text-xs font-medium text-foreground hover:text-primary">{conv.title}</p>
                      <p className="text-xs text-muted-foreground">{formatChatTime(conv.updatedAt)}</p>
                    </button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteChat(conv.id)}
                      className="h-6 w-6 p-0 hover:bg-destructive/10"
                    >
                      <X className="h-3 w-3 text-destructive" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Chat Messages Container */}
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 px-4">
            <div className="p-4 bg-primary/10 rounded-full">
              <Brain className="h-12 w-12 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">AI - Assistant</h3>
              <p className="text-sm text-muted-foreground">Unlock AI-powered insights for vehicle health, performance analytics, and predictive maintenance</p>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto mb-4 space-y-3 px-1 scrollbar-thin scrollbar-thumb-primary/30 scrollbar-track-transparent">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
              >
                {message.sender === 'ai' && (
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <Brain className="h-3 w-3 text-primary" />
                  </div>
                )}
                
                <div
                  className={`max-w-[75%] px-4 py-2.5 rounded-xl text-sm leading-relaxed ${
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none shadow-md'
                      : 'bg-secondary text-secondary-foreground rounded-bl-none dark:bg-gray-800 border border-border'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.text}</p>
                  <p className={`text-xs mt-1 opacity-70 ${message.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-2 justify-start">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Brain className="h-3 w-3 text-primary" />
                </div>
                <div className="bg-secondary text-secondary-foreground rounded-xl rounded-bl-none px-4 py-2.5 dark:bg-gray-800 border border-border">
                  <div className="flex space-x-2">
                    <div className="h-2 w-2 bg-primary rounded-full animate-bounce" />
                    <div className="h-2 w-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="h-2 w-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Quick Questions */}
        {messages.length === 0 && (
          <div className="mb-4 space-y-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
            <p className="text-xs font-semibold text-foreground">Popular vehicle topics:</p>
            <div className="grid grid-cols-2 gap-2">
              {quickQuestions.map((q, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  size="sm"
                  className="text-xs h-auto py-2 justify-start"
                  onClick={() => handleQuickQuestion(q.label)}
                >
                  <span className="mr-2">{q.icon}</span>
                  {q.label}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input Section */}
        <div className="space-y-2 pt-2 border-t border-border">
          {uploadedFile && (
            <div className="p-2 bg-primary/10 rounded border border-primary/20 flex items-center justify-between text-xs">
              <span>📎 {uploadedFile}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setUploadedFile(null)}
                className="h-5 w-5 p-0"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          )}
          
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              placeholder="Ask about your vehicle..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 text-sm h-10 rounded-lg"
              disabled={isLoading}
              aria-label="Message input"
            />
            
            <Button
              type="button"
              size="sm"
              variant={isListening ? 'default' : 'outline'}
              onClick={handleVoiceInput}
              className="h-10 w-10 p-0 rounded-lg"
              title="Voice input"
            >
              <Mic className={`h-4 w-4 ${isListening ? 'animate-pulse' : ''}`} />
            </Button>
            
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="h-10 w-10 p-0 rounded-lg"
              title="Upload file"
            >
              <Upload className="h-4 w-4" />
            </Button>
            
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileUpload}
              accept=".pdf,.txt,.doc,.docx"
            />
            
            <Button
              type="submit"
              size="sm"
              disabled={isLoading || !inputValue.trim()}
              className="h-10 w-10 p-0 rounded-lg"
              title="Send message"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>

          {/* Performance Stats */}
          <div className="grid grid-cols-2 gap-2 p-3 bg-primary/5 rounded-lg border border-primary/10">
            <div className="text-center">
              <div className={`text-sm font-bold ${drivingEfficiency >= 80 ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}`}>
                {drivingEfficiency}%
              </div>
              <div className="text-xs text-muted-foreground">Efficiency</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold flex items-center justify-center space-x-1 text-primary">
                <Zap className="h-3 w-3" />
                <span>{fuelEfficiency} MPG</span>
              </div>
              <div className="text-xs text-muted-foreground">Economy</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Vehicle Information Panel */}
      <Card className="dashboard-widget h-full bg-gradient-to-br from-background to-primary/5 dark:from-background dark:to-primary/10 overflow-y-auto hidden lg:flex flex-col">
        <div className="flex items-center space-x-2 mb-4 pb-3 border-b border-border">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Car className="h-5 w-5 text-primary" />
          </div>
          <h3 className="text-base font-bold">Vehicle Info</h3>
        </div>

        {/* Vehicle Status Overview */}
        <div className="space-y-4 mb-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-foreground flex items-center space-x-1">
              <Info className="h-3 w-3" /> Vehicle Status
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded border border-green-200 dark:border-green-800">
                <p className="font-semibold text-green-700 dark:text-green-400">Engine</p>
                <p className="text-green-600 dark:text-green-300 text-xs">Healthy</p>
              </div>
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-800">
                <p className="font-semibold text-blue-700 dark:text-blue-400">Battery</p>
                <p className="text-blue-600 dark:text-blue-300 text-xs">100%</p>
              </div>
              <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded border border-purple-200 dark:border-purple-800">
                <p className="font-semibold text-purple-700 dark:text-purple-400">Fuel</p>
                <p className="text-purple-600 dark:text-purple-300 text-xs">82%</p>
              </div>
              <div className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded border border-orange-200 dark:border-orange-800">
                <p className="font-semibold text-orange-700 dark:text-orange-400">Temp</p>
                <p className="text-orange-600 dark:text-orange-300 text-xs">90°C</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Vehicle Information */}
        {selectedVehicleInfo ? (
          <div className="space-y-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
            <h4 className="font-semibold text-sm text-primary">{selectedVehicleInfo.category}</h4>
            <p className="text-xs leading-relaxed text-secondary-foreground dark:text-gray-300">
              {selectedVehicleInfo.information}
            </p>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 p-3">
            <Car className="h-10 w-10 text-muted-foreground opacity-50" />
            <div>
              <p className="text-xs font-semibold text-foreground">Ask about vehicle</p>
              <p className="text-xs text-muted-foreground">Try asking about engine, battery, fuel, tires, brakes, suspension, cooling, or electrical systems</p>
            </div>
          </div>
        )}

        {/* Quick Links */}
        <div className="mt-auto pt-4 border-t border-border space-y-2">
          <p className="text-xs font-semibold text-foreground">Quick Info:</p>
          <div className="space-y-1 text-xs">
            {Object.entries(vehicleKnowledge).map(([key, info]) => (
              <Button
                key={key}
                variant="ghost"
                size="sm"
                className="w-full justify-start text-xs h-7"
                onClick={() => {
                  setSelectedVehicleInfo(info);
                  handleQuickQuestion(key.charAt(0).toUpperCase() + key.slice(1));
                }}
              >
                <span className="mr-2">→</span>
                {info.category}
              </Button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};