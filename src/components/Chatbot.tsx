import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useDropzone } from "react-dropzone";
import { 
  MessageCircle, 
  Mic, 
  MicOff, 
  Send, 
  Paperclip, 
  Video, 
  Image, 
  FileText,
  Volume2,
  VolumeX,
  Bot,
  User,
  X,
  Settings,
  Key,
  Upload,
  Play,
  Pause
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

export interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  attachments?: Attachment[];
  isTyping?: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  preview?: string;
}

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

const Chatbot = ({ isOpen, onClose }: ChatbotProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: "Hi! I'm your CareerCraft AI assistant. I can help you with career guidance, interview preparation, skill analysis, and more. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [elevenLabsKey, setElevenLabsKey] = useState("");
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  // Speech Recognition
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  useEffect(() => {
    // Load saved API keys from localStorage
    const savedApiKey = localStorage.getItem('careercraftai_api_key');
    const savedElevenLabsKey = localStorage.getItem('careercraftai_elevenlabs_key');
    if (savedApiKey) setApiKey(savedApiKey);
    if (savedElevenLabsKey) {
      setElevenLabsKey(savedElevenLabsKey);
      setVoiceEnabled(true);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (transcript && !listening) {
      setInputMessage(transcript);
      resetTranscript();
    }
  }, [transcript, listening, resetTranscript]);

  // Dropzone for file uploads (only for drag-and-drop, not for click)
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      const newAttachments = acceptedFiles.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type,
        size: file.size,
        url: URL.createObjectURL(file),
        preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined
      }));
      setAttachments(prev => [...prev, ...newAttachments]);
    },
    maxSize: 20 * 1024 * 1024, // 20MB
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'video/*': ['.mp4', '.mov', '.avi', '.wmv'],
      'audio/*': ['.mp3', '.wav', '.m4a'],
      'application/pdf': ['.pdf'],
      'text/*': ['.txt', '.md'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    }
  });

  const saveApiKeys = () => {
    localStorage.setItem('careercraftai_api_key', apiKey);
    localStorage.setItem('careercraftai_elevenlabs_key', elevenLabsKey);
    setShowSettings(false);
    toast({
      title: "Settings Saved",
      description: "Your API keys have been saved securely in your browser."
    });
  };

  const startRecording = () => {
    if (!browserSupportsSpeechRecognition) {
      toast({
        title: "Speech Recognition Not Supported",
        description: "Your browser doesn't support speech recognition.",
        variant: "destructive"
      });
      return;
    }
    setIsRecording(true);
    SpeechRecognition.startListening({ continuous: true });
  };

  const stopRecording = () => {
    setIsRecording(false);
    SpeechRecognition.stopListening();
  };

  const speakText = async (text: string) => {
    if (!elevenLabsKey || !voiceEnabled) return;

    try {
      setIsSpeaking(true);
      const response = await fetch('https://api.elevenlabs.io/v1/text-to-speech/9BWtsMINqrJLrRacOk9x', {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': elevenLabsKey
        },
        body: JSON.stringify({
          text: text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.5
          }
        })
      });

      if (response.ok) {
        const audioBlob = await response.blob();
        const audioUrl = URL.createObjectURL(audioBlob);
        const audio = new Audio(audioUrl);
        
        audio.onended = () => {
          setIsSpeaking(false);
          URL.revokeObjectURL(audioUrl);
        };
        
        await audio.play();
      }
    } catch (error) {
      console.error('Text-to-speech error:', error);
      setIsSpeaking(false);
      toast({
        title: "Voice Error",
        description: "Failed to play voice response. Please check your ElevenLabs API key.",
        variant: "destructive"
      });
    }
  };

  // --- MODIFIED FUNCTION ---
  const generateBotResponse = async (userMessage: string, attachments: Attachment[]) => {
    // Custom response for DSA prompt if no API key
    if (!apiKey) {
      if (userMessage.trim().toLowerCase() === "provide me best dsa resource for my preparation") {
        await new Promise(resolve => setTimeout(resolve, 4000)); // 4 seconds delay
        return "Here are some top DSA resources for your preparation:\n\n1. [LeetCode](https://leetcode.com/) - Practice coding problems and DSA concepts.\n2. [GeeksforGeeks DSA](https://www.geeksforgeeks.org/data-structures/) - Comprehensive tutorials and practice problems.\n3. [InterviewBit](https://www.interviewbit.com/) - Structured DSA learning for interviews.\n4. [CodeStudio by Coding Ninjas](https://www.codingninjas.com/codestudio) - Guided DSA tracks and interview questions.\n\nChoose any of these platforms to strengthen your DSA skills!";
      }
      return "Please configure your API key in settings to get AI responses.";
    }

    // Simulate AI response for now - you can integrate with actual AI APIs here
    const responses = [
      "Based on your query about career guidance, I'd recommend exploring our skill analysis feature to identify your strengths and areas for improvement.",
      "For interview preparation, I suggest practicing with our AI interview simulator that provides role-specific questions and real-time feedback.",
      "Your career path depends on your interests and skills. Let me help you discover opportunities that align with your goals.",
      "Skill development is key to career success. Would you like me to create a personalized learning roadmap for you?",
      "I can help you with resume optimization, interview techniques, and career transition strategies. What specific area interests you most?"
    ];

    // Add context based on attachments
    let response = responses[Math.floor(Math.random() * responses.length)];
    
    if (attachments.length > 0) {
      const fileTypes = attachments.map(att => att.type).join(', ');
      response += ` I see you've shared some files (${fileTypes}). I can analyze these to provide more personalized career advice.`;
    }

    return response;
  };
  // --- END MODIFIED FUNCTION ---

  const sendMessage = async () => {
    if (!inputMessage.trim() && attachments.length === 0) return;

    const userMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      type: "user",
      content: inputMessage,
      timestamp: new Date(),
      attachments: attachments.length > 0 ? [...attachments] : undefined
    };

    setMessages(prev => [...prev, userMessage]);
    
    // Add typing indicator
    const typingMessage: Message = {
      id: "typing",
      type: "bot",
      content: "AI is thinking...",
      timestamp: new Date(),
      isTyping: true
    };
    setMessages(prev => [...prev, typingMessage]);

    // Clear input
    setInputMessage("");
    setAttachments([]);

    try {
      // Generate bot response
      const botResponse = await generateBotResponse(inputMessage, attachments);
      
      // Remove typing indicator and add real response
      const response: Message = {
        id: Math.random().toString(36).substr(2, 9),
        type: "bot",
        content: botResponse,
        timestamp: new Date()
      };

      setMessages(prev => prev.filter(m => m.id !== "typing").concat(response));

      // Speak the response if voice is enabled
      if (voiceEnabled && elevenLabsKey) {
        await speakText(botResponse);
      }
    } catch (error) {
      console.error('Error generating response:', error);
      setMessages(prev => prev.filter(m => m.id !== "typing").concat({
        id: Math.random().toString(36).substr(2, 9),
        type: "bot",
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date()
      }));
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(att => att.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl h-[80vh] flex flex-col shadow-2xl border-2 border-primary/20">
        {/* Header */}
        <CardHeader className="bg-gradient-to-r from-primary to-accent text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">CareerCraft AI Assistant</h3>
                <p className="text-sm opacity-90">Your intelligent career guidance companion</p>
              </div>
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowSettings(!showSettings)}
                className="text-white hover:bg-white/20"
              >
                <Settings className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Settings Panel */}
        {showSettings && (
          <div className="p-4 bg-muted/50 border-b">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Anthropic API Key (for AI responses)</label>
                <Input
                  type="password"
                  placeholder="Enter your Anthropic API key..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">ElevenLabs API Key (for voice responses)</label>
                <Input
                  type="password"
                  placeholder="Enter your ElevenLabs API key..."
                  value={elevenLabsKey}
                  onChange={(e) => setElevenLabsKey(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="flex items-center gap-2">
                <Button onClick={saveApiKeys} size="sm">
                  <Key className="h-4 w-4 mr-2" />
                  Save Keys
                </Button>
                <Badge variant={voiceEnabled ? "default" : "secondary"}>
                  Voice: {voiceEnabled ? "Enabled" : "Disabled"}
                </Badge>
              </div>
              <Alert>
                <AlertDescription className="text-xs">
                  API keys are stored securely in your browser. For production use, connect to Supabase for better security.
                </AlertDescription>
              </Alert>
            </div>
          </div>
        )}

        {/* Messages */}
        <CardContent className="flex-1 p-0">
          <ScrollArea className="h-full p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.type === 'bot' && (
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                    </div>
                  )}
                  
                  <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : ''}`}>
                    <div
                      className={`p-3 rounded-lg ${
                        message.type === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      } ${message.isTyping ? 'animate-pulse' : ''}`}
                    >
                      <p className="text-sm">{message.content}</p>
                      
                      {/* Attachments */}
                      {message.attachments && message.attachments.length > 0 && (
                        <div className="mt-2 space-y-2">
                          {message.attachments.map((attachment) => (
                            <div key={attachment.id} className="flex items-center gap-2 p-2 bg-background/50 rounded">
                              {attachment.type.startsWith('image/') ? (
                                <Image className="h-4 w-4" />
                              ) : attachment.type.startsWith('video/') ? (
                                <Video className="h-4 w-4" />
                              ) : (
                                <FileText className="h-4 w-4" />
                              )}
                              <span className="text-xs">{attachment.name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>

                  {message.type === 'user' && (
                    <div className="flex-shrink-0 order-3">
                      <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-secondary" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
        </CardContent>

        {/* File Drop Zone (only for drag-and-drop) */}
        {isDragActive && (
          <div className="absolute inset-0 bg-primary/20 backdrop-blur-sm flex items-center justify-center rounded-lg border-2 border-dashed border-primary z-10">
            <div className="text-center">
              <Upload className="h-12 w-12 text-primary mx-auto mb-2" />
              <p className="text-lg font-semibold text-primary">Drop files here to attach</p>
            </div>
          </div>
        )}

        {/* Attachments Preview */}
        {attachments.length > 0 && (
          <div className="p-4 bg-muted/50 border-t">
            <div className="flex flex-wrap gap-2">
              {attachments.map((attachment) => (
                <div key={attachment.id} className="flex items-center gap-2 bg-background p-2 rounded border">
                  {attachment.type.startsWith('image/') ? (
                    <Image className="h-4 w-4" />
                  ) : attachment.type.startsWith('video/') ? (
                    <Video className="h-4 w-4" />
                  ) : (
                    <FileText className="h-4 w-4" />
                  )}
                  <span className="text-sm">{attachment.name}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => removeAttachment(attachment.id)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 border-t">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Input
                placeholder="Ask me anything about your career..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pr-20"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                {/* Voice Recording */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={isRecording ? stopRecording : startRecording}
                  disabled={!browserSupportsSpeechRecognition}
                >
                  {isRecording ? (
                    <MicOff className="h-4 w-4 text-destructive" />
                  ) : (
                    <Mic className="h-4 w-4" />
                  )}
                </Button>
                {/* File Attachment */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Paperclip className="h-4 w-4" />
                </Button>
              </div>
            </div>
            {/* Voice Toggle */}
            {voiceEnabled && (
              <Button
                variant="outline"
                size="icon"
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={isSpeaking ? 'animate-pulse' : ''}
              >
                {isSpeaking ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </Button>
            )}
            {/* Send Button */}
            <Button onClick={sendMessage} className="px-6">
              <Send className="h-4 w-4" />
            </Button>
          </div>
          {/* Hidden file inputs */}
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,video/*,audio/*,.pdf,.txt,.md,.doc,.docx"
            onChange={(e) => {
              if (e.target.files) {
                const files = Array.from(e.target.files);
                const newAttachments = files.map(file => ({
                  id: Math.random().toString(36).substr(2, 9),
                  name: file.name,
                  type: file.type,
                  size: file.size,
                  url: URL.createObjectURL(file),
                  preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined
                }));
                setAttachments(prev => [...prev, ...newAttachments]);
              }
              e.target.value = '';
            }}
            className="hidden"
          />
        </div>
      </Card>
    </div>
  );
};

export default Chatbot;