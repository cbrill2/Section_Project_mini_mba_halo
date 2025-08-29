import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, User, Send, Paperclip, Lightbulb, BarChart3 } from "lucide-react";
import { chatApi } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm your Halo AI assistant. I can help you analyze your information, highlight trends, and provide answers to your data in real time. What would you like to know?",
      isUser: false,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const { toast } = useToast();

  const sendMessageMutation = useMutation({
    mutationFn: chatApi.sendMessage,
    onSuccess: (response) => {
      const aiMessage: Message = {
        id: Date.now().toString(),
        content: response.message,
        isUser: false,
        timestamp: response.timestamp,
      };
      setMessages(prev => [...prev, aiMessage]);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    sendMessageMutation.mutate(inputMessage);
    setInputMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const suggestedQuestions = [
    "What's the trend in reaction wheel performance over the past month?",
    "Which spacecraft are showing declining health scores?",
    "How many critical alerts have occurred in the last 7 days?",
    "Which components have required the most maintenance recently?",
    "Predict which spacecraft are likely to experience a failure in the next 30 days",
    "Identify components with anomalous vibration or temperature levels",
    "Forecast maintenance demand based on recent health score trends",
    "Which telemetry parameters most frequently correlate with critical alerts?",
  ];

  const handleSuggestedQuestion = (question: string) => {
    setInputMessage(question);
  };

  return (
    <Layout title="Halo AI Assistant" subtitle="Ask questions using natural language">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Enhanced Chat Header */}
        <div className="halo-card p-8" style={{ background: 'linear-gradient(135deg, #B5D2E6 0%, rgba(181, 210, 230, 0.1) 100%)' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="halo-gradient rounded-2xl p-4 shadow-lg">
                <Bot className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-primary mb-2">Halo AI Assistant</h2>
                <p className="text-muted-foreground text-lg">
                  Interact with your data through conversational natural language queries
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-green-50 text-green-700 border border-green-200 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Connected
              </div>
              <p className="text-xs text-muted-foreground">Response time: ~2.3s</p>
            </div>
          </div>
        </div>

        {/* Enhanced Chat Messages Container */}
        <div className="halo-card">
          <div className="flex flex-col h-96 md:h-[550px]">
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              {messages.map((message) => (
                <div key={message.id} className={`chat-message ${message.isUser ? 'user' : ''}`}>
                  {!message.isUser && (
                    <div className="w-10 h-10 halo-gradient rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                      <Bot className="h-5 w-5 text-white" />
                    </div>
                  )}
                  
                  <div className="flex-1">
                    <div className={`chat-bubble ${message.isUser ? 'user' : 'ai'}`}>
                      <div className={message.isUser ? 'text-white font-medium' : 'text-foreground'}>
                        {message.content.split('\n').map((line, index) => (
                          <div key={index} className={line.startsWith('•') ? 'ml-4' : ''}>
                            {line}
                          </div>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 flex items-center">
                      {!message.isUser && <Bot className="h-3 w-3 mr-1" />}
                      {message.isUser && <User className="h-3 w-3 mr-1" />}
                      {new Date(message.timestamp).toLocaleTimeString()}
                    </p>
                  </div>

                  {message.isUser && (
                    <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                      <User className="h-5 w-5 text-secondary-foreground" />
                    </div>
                  )}
                </div>
              ))}

              {sendMessageMutation.isPending && (
                <div className="chat-message">
                  <div className="w-10 h-10 halo-gradient rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="chat-bubble ai">
                      <div className="flex items-center space-x-3">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                        <span className="text-sm text-muted-foreground">Halo AI is analyzing your query...</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Suggested Questions */}
            <div className="border-t border-secondary/20 p-4 bg-gradient-to-r from-gray-50 to-secondary/5">
              <div className="text-sm text-muted-foreground mb-3">Try asking:</div>
              <div className="flex flex-wrap gap-2 mb-4">
                {[
                  "Show me critical alerts for SC-101",
                  "What's the health status of SC-100 RW-1?",
                  "Show me trends for SC-102 Reaction Wheel 2",
                  "Which spacecraft needs maintenance?",
                  "Tell me about vibration anomalies"
                ].map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => setInputMessage(suggestion)}
                    className="px-3 py-1 text-xs bg-white border border-secondary/30 rounded-full hover:bg-secondary/10 hover:border-primary/50 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* Enhanced Chat Input */}
            <div className="border-t border-secondary/20 p-6 bg-gradient-to-r from-gray-50 to-secondary/5">
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <div className="relative">
                    <Input 
                      type="text"
                      placeholder="Ask about spacecraft health, alerts, or component trends..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="pr-12 py-3 text-base border-secondary/30 focus:border-primary rounded-xl shadow-sm"
                    />
                    <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors">
                      <Paperclip className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                <Button 
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || sendMessageMutation.isPending}
                  className="halo-button-primary py-3 px-6"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Ask Halo
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Suggested Questions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="halo-card p-6">
            <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <Lightbulb className="h-5 w-5 text-primary mr-2" />
              Quick Start Questions
            </h4>
            <div className="space-y-3">
              {suggestedQuestions.slice(0, 4).map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full text-left justify-start h-auto p-4 border-secondary/30 hover:bg-secondary/10 hover:border-primary whitespace-normal"
                  onClick={() => handleSuggestedQuestion(question)}
                >
                  <div className="text-sm font-medium text-foreground break-words leading-relaxed">{question}</div>
                </Button>
              ))}
            </div>
          </div>

          <div className="halo-card p-6">
            <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <BarChart3 className="h-5 w-5 text-secondary-foreground mr-2" />
              Advanced Analytics
            </h4>
            <div className="space-y-3">
              {suggestedQuestions.slice(4, 8).map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full text-left justify-start h-auto p-4 border-secondary/30 hover:bg-secondary/10 hover:border-primary whitespace-normal"
                  onClick={() => handleSuggestedQuestion(question)}
                >
                  <div className="text-sm font-medium text-foreground break-words leading-relaxed">{question}</div>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
