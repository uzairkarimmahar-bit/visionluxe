import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, User, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { ChatMessage } from '../types';
import { cn } from '../lib/utils';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const { user, profile } = useAuth();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user || !isOpen) return;

    const chatId = user.uid; // Simple one-on-one chat with admin
    const q = query(
      collection(db, 'chats', chatId, 'messages'),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ChatMessage));
      setMessages(msgs);
      setTimeout(() => {
        scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
      }, 100);
    });

    return unsubscribe;
  }, [user, isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !user) return;

    const chatId = user.uid;
    const msgData = {
      senderId: user.uid,
      text: message,
      timestamp: new Date().toISOString(),
      isRead: false,
    };

    setMessage('');
    await addDoc(collection(db, 'chats', chatId, 'messages'), msgData);
    
    // Auto-reply simulation from "AI Stylist"
    setTimeout(async () => {
       await addDoc(collection(db, 'chats', chatId, 'messages'), {
        senderId: 'system_ai',
        text: "Thank you for reaching out to Vision Luxe. Our stylists are currently assisting other clients. How can I help you refine your choice today?",
        timestamp: new Date().toISOString(),
        isRead: false,
      });
    }, 1500);
  };

  if (!user) return null;

  return (
    <div className="fixed bottom-10 right-10 z-[100]">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-gold text-black shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-[400px] max-w-[calc(100vw-40px)] h-[550px] glass overflow-hidden flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="bg-gold p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center">
                <Sparkles size={24} className="text-black" />
              </div>
              <div>
                <h4 className="text-black font-bold uppercase tracking-widest text-sm">Luxury Concierge</h4>
                <p className="text-black/60 text-[10px] uppercase font-semibold">Available 24/7</p>
              </div>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar"
            >
              {messages.length === 0 && (
                <div className="text-center py-10">
                  <p className="text-xs text-gray-500 uppercase tracking-widest leading-loose">
                    Inquire about our collection, <br /> sizing, or bespoke styling.
                  </p>
                </div>
              )}
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  className={cn(
                    "flex flex-col max-w-[80%]",
                    msg.senderId === user.uid ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div className={cn(
                    "p-4 text-xs leading-relaxed",
                    msg.senderId === user.uid 
                      ? "bg-gold text-black rounded-l-2xl rounded-tr-2xl" 
                      : "bg-white/5 border border-white/10 text-white rounded-r-2xl rounded-tl-2xl"
                  )}>
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-gray-600 mt-1 uppercase tracking-widest">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10 bg-black/40">
              <div className="relative">
                <input 
                  type="text" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Inquire..."
                  className="w-full bg-white/5 border border-white/10 focus:border-gold outline-none px-6 py-4 pr-14 text-sm"
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gold hover:text-white transition-colors"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatWidget;
