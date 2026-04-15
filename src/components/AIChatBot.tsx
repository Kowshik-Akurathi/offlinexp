import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { GoogleGenerativeAI } from '@google/generative-ai';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
};

// Initialize Gemini API
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export function AIChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi there! I am Kowshik, your intelligent AI assistant. How can I help you today?',
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userText = inputValue;
    const newUserMessage: Message = {
      id: Date.now().toString(),
      text: userText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInputValue('');
    setIsTyping(true);

    if (!genAI) {
      // Fallback if API key is missing
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            text: "It looks like my Gemini API Key hasn't been configured yet! Please add VITE_GEMINI_API_KEY to your .env.local file and restart the server so I can start answering properly.",
            sender: 'ai',
            timestamp: new Date(),
          },
        ]);
        setIsTyping(false);
      }, 1000);
      return;
    }

    try {
      // For a robust chat, we should use startChat(), but for simplicity we can just generate a single response 
      // based on the conversation history constructed as a string to mimic context.
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      
      // Building context from previous messages
      const historyContext = messages.map(m => `${m.sender === 'user' ? 'User' : 'Kowshik'}: ${m.text}`).join('\n');
      const prompt = `You are a helpful and successful AI assistant named Kowshik. Be concise, friendly, and helpful. Here is the conversation history:\n${historyContext}\nUser: ${userText}\nKowshik:`;
      
      const result = await model.generateContent(prompt);
      const responseText = result.response.text();

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          text: responseText,
          sender: 'ai',
          timestamp: new Date(),
        },
      ]);
    } catch (error: any) {
      console.error('Error generating AI response:', error);
      
      let cleanErrorMessage = "I'm having a little trouble connecting right now.";
      if (error.message?.includes("API key not valid") || error.message?.includes("credentials")) {
        cleanErrorMessage = "My API key is invalid or incomplete! Please make sure you copied the entire key from Google AI Studio and pasted it into the .env.local file.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          text: cleanErrorMessage,
          sender: 'ai',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
      {isOpen && (
        <div 
          className={cn(
            "bg-background border rounded-lg shadow-xl mb-4 flex flex-col overflow-hidden transition-all duration-300 ease-in-out",
            "w-[calc(100vw-2rem)] sm:w-[400px] h-[500px] max-h-[calc(100vh-6rem)]"
          )}
        >
          {/* Header */}
          <div className="bg-primary text-primary-foreground p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot size={20} />
              <h3 className="font-semibold">Kowshik AI</h3>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-primary-foreground hover:bg-primary-foreground/20 h-8 w-8"
              onClick={() => setIsOpen(false)}
            >
              <X size={18} />
            </Button>
          </div>

          {/* Messages Area */}
          <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="flex flex-col gap-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={cn(
                    "flex max-w-[85%] rounded-2xl p-3",
                    msg.sender === 'user' 
                      ? "bg-primary text-primary-foreground self-end rounded-tr-sm" 
                      : "bg-muted text-foreground self-start rounded-tl-sm"
                  )}
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-sm prose dark:prose-invert prose-sm max-w-none">{msg.text}</span>
                    <span className="text-[10px] opacity-70 self-end">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="bg-muted text-foreground self-start rounded-tl-sm rounded-2xl p-3 max-w-[85%] flex items-center gap-2 h-[44px]">
                  <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-3 bg-background border-t flex items-center gap-2">
            <Input
              placeholder="Ask Kowshik anything..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1"
            />
            <Button size="icon" onClick={handleSend} disabled={!inputValue.trim() || isTyping}>
              <Send size={18} />
            </Button>
          </div>
        </div>
      )}

      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-full w-14 h-14 shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
        >
          <MessageSquare size={24} />
        </Button>
      )}
    </div>
  );
}
