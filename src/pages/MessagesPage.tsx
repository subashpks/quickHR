import { useState } from "react";
import { Search, Send, MoreVertical, Phone, Video, Check, CheckCheck, MessageSquare } from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState<string | null>("1");
  const [message, setMessage] = useState("");

  const conversations = [
    { id: "1", name: "Ravi Kumar", lastMsg: "I'll be there by 3 PM.", time: "2:45 PM", unread: 2, online: true, image: "https://picsum.photos/seed/ravi/100/100" },
    { id: "2", name: "Anita Singh", lastMsg: "Thank you for the booking!", time: "Yesterday", unread: 0, online: false, image: "https://picsum.photos/seed/anita/100/100" },
    { id: "3", name: "Suresh Das", lastMsg: "Can you share the location?", time: "Monday", unread: 0, online: true, image: "https://picsum.photos/seed/suresh/100/100" },
  ];

  const messages = [
    { id: "1", text: "Hi Ravi, are you available for AC repair today?", sender: "me", time: "2:30 PM", status: "read" },
    { id: "2", text: "Yes, I am available. What's the issue?", sender: "them", time: "2:32 PM" },
    { id: "3", text: "It's not cooling properly and making some noise.", sender: "me", time: "2:35 PM", status: "read" },
    { id: "4", text: "Got it. I'll be there by 3 PM.", sender: "them", time: "2:45 PM" },
  ];

  return (
    <div className="h-[calc(100vh-160px)] flex bg-white rounded-3xl shadow-card border border-gray-100 overflow-hidden">
      {/* Inbox Sidebar */}
      <div className={cn(
        "w-full md:w-80 border-r border-gray-100 flex flex-col bg-white z-20",
        selectedChat ? "hidden md:flex" : "flex"
      )}>
        <div className="p-6 border-b border-gray-50">
          <h2 className="text-xl font-bold text-secondary mb-4">Messages</h2>
          <div className="bg-background p-2 rounded-xl flex items-center gap-2">
            <Search className="text-muted ml-2" size={18} />
            <input 
              type="text" 
              placeholder="Search chats..." 
              className="bg-transparent border-none outline-none text-sm w-full font-medium"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {conversations.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={cn(
                "w-full p-4 flex items-center gap-4 transition-colors border-b border-gray-50",
                selectedChat === chat.id ? "bg-primary/5 border-l-4 border-l-primary" : "hover:bg-gray-50"
              )}
            >
              <div className="relative">
                <img 
                  src={chat.image} 
                  alt={chat.name} 
                  className="w-12 h-12 rounded-xl object-cover"
                  referrerPolicy="no-referrer"
                />
                {chat.online && (
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-white" />
                )}
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-secondary truncate">{chat.name}</h4>
                  <span className="text-[10px] font-bold text-muted">{chat.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-muted truncate">{chat.lastMsg}</p>
                  {chat.unread > 0 && (
                    <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Thread */}
      <div className={cn(
        "flex-1 flex flex-col bg-background/30 relative",
        !selectedChat ? "hidden md:flex items-center justify-center" : "flex"
      )}>
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <button onClick={() => setSelectedChat(null)} className="md:hidden p-2 -ml-2 text-muted">
                  <Check size={24} className="rotate-180" />
                </button>
                <img 
                  src={conversations.find(c => c.id === selectedChat)?.image} 
                  alt="Chat" 
                  className="w-10 h-10 rounded-xl object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-secondary leading-tight">
                    {conversations.find(c => c.id === selectedChat)?.name}
                  </h4>
                  <p className="text-[10px] font-bold text-accent uppercase tracking-wider">Online</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-muted hover:text-primary transition-colors">
                  <Phone size={20} />
                </button>
                <button className="p-2 text-muted hover:text-primary transition-colors">
                  <Video size={20} />
                </button>
                <button className="p-2 text-muted hover:text-primary transition-colors">
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={cn(
                    "flex flex-col max-w-[80%]",
                    msg.sender === "me" ? "ml-auto items-end" : "items-start"
                  )}
                >
                  <div className={cn(
                    "px-4 py-3 rounded-2xl text-sm font-medium shadow-sm",
                    msg.sender === "me" 
                      ? "bg-primary text-white rounded-tr-none" 
                      : "bg-white text-secondary rounded-tl-none border border-gray-100"
                  )}>
                    {msg.text}
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[10px] text-muted font-bold">{msg.time}</span>
                    {msg.sender === "me" && (
                      msg.status === "read" ? <CheckCheck size={12} className="text-blue-500" /> : <Check size={12} className="text-muted" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100">
              <form 
                onSubmit={(e) => { e.preventDefault(); setMessage(""); }}
                className="bg-background p-2 rounded-2xl flex items-center gap-2"
              >
                <input 
                  type="text" 
                  placeholder="Type a message..." 
                  className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-sm font-medium"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button 
                  type="submit"
                  className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center hover:brightness-110 transition-all active:scale-95"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto text-muted shadow-sm">
              <MessageSquare size={40} />
            </div>
            <h3 className="text-xl font-bold text-secondary">Your Messages</h3>
            <p className="text-muted max-w-xs mx-auto">Select a conversation from the left to start chatting.</p>
          </div>
        )}
      </div>
    </div>
  );
}
