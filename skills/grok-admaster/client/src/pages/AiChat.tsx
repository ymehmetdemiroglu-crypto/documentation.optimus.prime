import { useState, useRef, useEffect } from 'react';
import { chatApi } from '../api/client';
import { supabase } from '../lib/supabase';
import type { ChatMessage } from '../types';

export default function AiChat() {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [historyLoaded, setHistoryLoaded] = useState(false);
    const [suggestions, setSuggestions] = useState<string[]>([
        'Analyze my ACOS performance',
        'Show top performing keywords',
        'Optimize budget allocation',
    ]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Load chat history from database
    useEffect(() => {
        const loadHistory = async () => {
            const { data } = await supabase
                .from('chat_messages')
                .select('*')
                .order('created_at', { ascending: true })
                .limit(50);

            if (data && data.length > 0) {
                setMessages(data.map(msg => ({
                    role: msg.sender === 'grok' ? 'assistant' as const : 'user' as const,
                    content: msg.content,
                    timestamp: msg.created_at || new Date().toISOString(),
                })));
            } else {
                // Show welcome message if no history
                setMessages([{
                    role: 'assistant',
                    content: "Hello! I'm Grok, your AI advertising assistant. How can I help optimize your campaigns today?",
                    timestamp: new Date().toISOString(),
                }]);
            }
            setHistoryLoaded(true);
        };
        loadHistory();
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSend = async (text?: string) => {
        const messageText = text || input.trim();
        if (!messageText || loading) return;

        const userMessage: ChatMessage = {
            role: 'user',
            content: messageText,
            timestamp: new Date().toISOString(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const response = await chatApi.sendMessage(messageText);

            const assistantMessage: ChatMessage = {
                role: 'assistant',
                content: response.response,
                timestamp: response.timestamp,
            };

            setMessages(prev => [...prev, assistantMessage]);

            if (response.suggestions) {
                setSuggestions(response.suggestions);
            }
        } catch (error) {
            console.error('Failed to send message:', error);
            const errorMessage: ChatMessage = {
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please try again.',
                timestamp: new Date().toISOString(),
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    if (!historyLoaded) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-cyber-cyan text-xl animate-pulse">Loading chat...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
                {/* Header */}
                <div className="border-b border-gray-800 pb-6 mb-6">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-cyber-purple to-cyber-cyan bg-clip-text text-transparent">
                        Grok AI Assistant
                    </h1>
                    <p className="text-gray-400 mt-2">Your intelligent advertising optimization partner</p>
                </div>

                {/* Messages Container */}
                <div className="flex-1 overflow-y-auto space-y-4 mb-6 pr-4 custom-scrollbar">
                    {messages.map((message, index) => (
                        <MessageBubble key={index} message={message} />
                    ))}
                    {loading && (
                        <div className="flex items-center gap-2 text-cyber-cyan">
                            <div className="w-2 h-2 bg-cyber-cyan rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <div className="w-2 h-2 bg-cyber-cyan rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <div className="w-2 h-2 bg-cyber-cyan rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            <span className="ml-2">Grok is thinking...</span>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Suggestions */}
                {suggestions.length > 0 && (
                    <div className="mb-4">
                        <p className="text-gray-400 text-sm mb-2">Suggested questions:</p>
                        <div className="flex flex-wrap gap-2">
                            {suggestions.map((suggestion, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleSend(suggestion)}
                                    className="px-4 py-2 bg-cyber-darker border border-cyber-cyan/30 text-cyber-cyan text-sm rounded-full hover:bg-cyber-cyan/10 hover:border-cyber-cyan transition-all"
                                    disabled={loading}
                                >
                                    {suggestion}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Input Area */}
                <div className="card-glow">
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask Grok anything about your campaigns..."
                            className="input flex-1"
                            disabled={loading}
                        />
                        <button
                            onClick={() => handleSend()}
                            disabled={loading || !input.trim()}
                            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function MessageBubble({ message }: { message: ChatMessage }) {
    const isUser = message.role === 'user';

    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] ${isUser ? 'order-2' : 'order-1'}`}>
                <div className={`p-4 rounded-lg ${isUser
                        ? 'bg-cyber-cyan text-cyber-black ml-auto'
                        : 'bg-cyber-darker border border-gray-800'
                    }`}>
                    <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
                <p className={`text-xs text-gray-500 mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
                    {new Date(message.timestamp).toLocaleTimeString()}
                </p>
            </div>
        </div>
    );
}
