"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import {
  Search, Send, Smile, Paperclip, Phone, Video,
  MoreHorizontal, ArrowLeft, Sparkles, Image as ImageIcon,
  X, Check, CheckCheck
} from "lucide-react";

const conversations = [
  {
    id: "1",
    name: "Priya Patel",
    avatar: "PP",
    color: "#06b6d4",
    online: true,
    lastMessage: "That project idea sounds amazing! When can we collaborate?",
    time: "2m",
    unread: 2,
    school: "Stanford University",
  },
  {
    id: "2",
    name: "Marcus Chen",
    avatar: "MC",
    color: "#8b5cf6",
    online: true,
    lastMessage: "I just pushed the new robotics firmware. Check it out!",
    time: "15m",
    unread: 0,
    school: "Innovation Academy",
  },
  {
    id: "3",
    name: "Kai Tanaka",
    avatar: "KT",
    color: "#f97316",
    online: false,
    lastMessage: "Great work on the AI Research showcase 🔥",
    time: "1h",
    unread: 0,
    school: "Future STEM School",
  },
  {
    id: "4",
    name: "Zoe Williams",
    avatar: "ZW",
    color: "#ec4899",
    online: false,
    lastMessage: "Can you review my UX portfolio before the deadline?",
    time: "3h",
    unread: 1,
    school: "Creative Tech College",
  },
  {
    id: "5",
    name: "Noah Kim",
    avatar: "NK",
    color: "#10b981",
    online: true,
    lastMessage: "The hackathon team is locked in 🚀",
    time: "5h",
    unread: 0,
    school: "Caltech High",
  },
  {
    id: "6",
    name: "Emma Liu",
    avatar: "EL",
    color: "#4f8ef7",
    online: false,
    lastMessage: "Sent you the dataset for the climate model",
    time: "1d",
    unread: 0,
    school: "Tsinghua HS",
  },
];

type Message = {
  id: string;
  text: string;
  sender: "me" | "them";
  time: string;
  read: boolean;
};

const initialMessages: Record<string, Message[]> = {
  "1": [
    { id: "1", text: "Hey Aria! I saw your NeuralChat project on the showcase 🤩", sender: "them", time: "10:30 AM", read: true },
    { id: "2", text: "Thanks Priya! It took forever but I'm really happy with how it turned out 😊", sender: "me", time: "10:32 AM", read: true },
    { id: "3", text: "The real-time sentiment analysis is insane. How did you train the model?", sender: "them", time: "10:33 AM", read: true },
    { id: "4", text: "I used a fine-tuned BERT model on a custom dataset of student conversations. Happy to share the notebook!", sender: "me", time: "10:35 AM", read: true },
    { id: "5", text: "Yes please!! Also, I've been working on a FinTech app with similar ML features", sender: "them", time: "10:36 AM", read: true },
    { id: "6", text: "That project idea sounds amazing! When can we collaborate?", sender: "them", time: "10:38 AM", read: false },
  ],
  "2": [
    { id: "1", text: "Yo! Are you joining the robotics competition next month?", sender: "them", time: "Yesterday", read: true },
    { id: "2", text: "Absolutely! Our team is already working on the autonomous navigation module", sender: "me", time: "Yesterday", read: true },
    { id: "3", text: "I just pushed the new robotics firmware. Check it out!", sender: "them", time: "2:15 PM", read: true },
  ],
  "3": [
    { id: "1", text: "Your research presentation was mind-blowing today", sender: "them", time: "Today", read: true },
    { id: "2", text: "Ahh thank you so much! I was so nervous 😅", sender: "me", time: "Today", read: true },
    { id: "3", text: "Great work on the AI Research showcase 🔥", sender: "them", time: "3:00 PM", read: true },
  ],
};

export default function MessagesPage() {
  const [activeConvo, setActiveConvo] = useState(conversations[0]);
  const [messages, setMessages] = useState<Record<string, Message[]>>(initialMessages);
  const [inputText, setInputText] = useState("");
  const [search, setSearch] = useState("");
  const [mobileView, setMobileView] = useState<"list" | "chat">("list");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentMessages = messages[activeConvo.id] || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentMessages]);

  const sendMessage = () => {
    if (!inputText.trim()) return;
    const newMsg: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      sender: "me",
      time: "Just now",
      read: false,
    };
    setMessages(prev => ({
      ...prev,
      [activeConvo.id]: [...(prev[activeConvo.id] || []), newMsg],
    }));
    setInputText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const filteredConvos = conversations.filter(c =>
    !search || c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-screen flex overflow-hidden">
      {/* Sidebar list */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className={`w-full lg:w-80 border-r border-white/10 flex flex-col flex-shrink-0 ${mobileView === "chat" ? "hidden lg:flex" : "flex"}`}
      >
        <div className="p-4 border-b border-white/10">
          <h1 className="font-space font-bold text-xl text-white mb-3">Messages</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations…"
              className="w-full pl-10 pr-4 py-2.5 glass border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredConvos.map((convo) => (
            <motion.button
              key={convo.id}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
              onClick={() => {
                setActiveConvo(convo);
                setMobileView("chat");
              }}
              className={`w-full flex items-center gap-3 p-4 text-left transition-all ${
                activeConvo.id === convo.id ? "bg-primary/10 border-l-2 border-primary" : "border-l-2 border-transparent"
              }`}
            >
              <div className="relative flex-shrink-0">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm text-white"
                  style={{ background: `linear-gradient(135deg, ${convo.color}, ${convo.color}80)` }}
                >
                  {convo.avatar}
                </div>
                {convo.online && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-[#060612]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-semibold text-sm text-white">{convo.name}</span>
                  <span className="text-[11px] text-white/40 flex-shrink-0">{convo.time}</span>
                </div>
                <p className="text-xs text-white/50 truncate">{convo.lastMessage}</p>
              </div>
              {convo.unread > 0 && (
                <div className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                  {convo.unread}
                </div>
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Chat window */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`flex-1 flex flex-col ${mobileView === "list" ? "hidden lg:flex" : "flex"}`}
      >
        {/* Chat header */}
        <div className="flex items-center gap-3 p-4 border-b border-white/10 glass">
          <button
            onClick={() => setMobileView("list")}
            className="lg:hidden mr-1 text-white/60 hover:text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="relative">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm text-white"
              style={{ background: `linear-gradient(135deg, ${activeConvo.color}, ${activeConvo.color}80)` }}
            >
              {activeConvo.avatar}
            </div>
            {activeConvo.online && (
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-[#060612]" />
            )}
          </div>
          <div className="flex-1">
            <h2 className="font-space font-bold text-sm text-white">{activeConvo.name}</h2>
            <p className="text-xs text-white/50">{activeConvo.online ? "Online now" : "Offline"} · {activeConvo.school}</p>
          </div>
          <div className="flex items-center gap-2">
            <motion.button whileHover={{ scale: 1.1 }} className="w-9 h-9 glass rounded-xl border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors">
              <Phone className="w-4 h-4" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.1 }} className="w-9 h-9 glass rounded-xl border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors">
              <Video className="w-4 h-4" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.1 }} className="w-9 h-9 glass rounded-xl border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {currentMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full">
              <div className="text-5xl mb-4">💬</div>
              <h3 className="font-space font-semibold text-white mb-2">Start a conversation</h3>
              <p className="text-white/50 text-sm text-center max-w-sm">Send a message to {activeConvo.name} and start building your global student network!</p>
            </div>
          ) : (
            <>
              {/* Date separator */}
              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-xs text-white/30 px-3">Today</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {currentMessages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                >
                  {msg.sender === "them" && (
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs text-white mr-2 flex-shrink-0 self-end"
                      style={{ background: `linear-gradient(135deg, ${activeConvo.color}, ${activeConvo.color}80)` }}
                    >
                      {activeConvo.avatar}
                    </div>
                  )}
                  <div className={`max-w-[70%] ${msg.sender === "me" ? "items-end" : "items-start"} flex flex-col gap-1`}>
                    <div
                      className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        msg.sender === "me"
                          ? "bg-gradient-to-r from-primary to-secondary text-white rounded-br-sm"
                          : "glass border border-white/10 text-white/90 rounded-bl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <div className={`flex items-center gap-1 ${msg.sender === "me" ? "flex-row-reverse" : ""}`}>
                      <span className="text-[10px] text-white/30">{msg.time}</span>
                      {msg.sender === "me" && (
                        msg.read
                          ? <CheckCheck className="w-3 h-3 text-primary" />
                          : <Check className="w-3 h-3 text-white/30" />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Typing indicator area */}
        <div className="px-4 pb-1">
          <AnimatePresence>
            {activeConvo.online && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-xs text-white/40 mb-2"
              >
                <div
                  className="w-5 h-5 rounded-lg flex items-center justify-center font-bold text-[9px] text-white"
                  style={{ background: activeConvo.color }}
                >
                  {activeConvo.avatar[0]}
                </div>
                <div className="flex gap-0.5">
                  {[0, 1, 2].map((j) => (
                    <motion.div
                      key={j}
                      className="w-1.5 h-1.5 rounded-full bg-white/40"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: j * 0.15 }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input area */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-end gap-3">
            <div className="flex items-center gap-2">
              <motion.button whileHover={{ scale: 1.1 }} className="w-9 h-9 glass rounded-xl border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors flex-shrink-0">
                <Paperclip className="w-4 h-4" />
              </motion.button>
              <motion.button whileHover={{ scale: 1.1 }} className="w-9 h-9 glass rounded-xl border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors flex-shrink-0">
                <ImageIcon className="w-4 h-4" />
              </motion.button>
            </div>

            <div className="flex-1 relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Message ${activeConvo.name}…`}
                rows={1}
                className="w-full px-4 py-3 glass border border-white/10 rounded-2xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-primary/50 transition-all resize-none"
                style={{ minHeight: "44px", maxHeight: "120px" }}
              />
            </div>

            <div className="flex items-center gap-2">
              <motion.button whileHover={{ scale: 1.1 }} className="w-9 h-9 glass rounded-xl border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors flex-shrink-0">
                <Smile className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={sendMessage}
                disabled={!inputText.trim()}
                className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                  inputText.trim()
                    ? "bg-gradient-to-r from-primary to-secondary text-white shadow-glow"
                    : "glass border border-white/10 text-white/30"
                }`}
              >
                <Send className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* AI Suggest */}
          <div className="flex items-center gap-2 mt-2">
            <Sparkles className="w-3 h-3 text-secondary" />
            <span className="text-[11px] text-white/30">ScholarNet AI can suggest conversation starters</span>
            <button className="text-[11px] text-secondary hover:text-secondary/80 font-semibold">Try it</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
