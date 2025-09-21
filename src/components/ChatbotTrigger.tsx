import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Sparkles } from "lucide-react";
import Chatbot from "./Chatbot";

const ChatbotTrigger = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <Button
          onClick={() => setIsChatOpen(true)}
          size="lg"
          className="h-14 w-14 rounded-full shadow-2xl bg-gradient-to-r from-primary to-accent hover:shadow-glow animate-glow group"
        >
          <MessageCircle className="h-6 w-6 group-hover:scale-110 transition-transform" />
        </Button>
        
        {/* Tooltip */}
        <div className="absolute bottom-16 right-0 bg-card text-card-foreground p-3 rounded-lg shadow-lg border border-border/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Ask CareerCraft AI</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Get instant career guidance with voice & file support
          </p>
        </div>
      </div>

      {/* Chatbot Modal */}
      <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </>
  );
};

export default ChatbotTrigger;