
import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { getGeminiChatResponse } from '../services/geminiService';
import { Message } from '../types';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  
  // Chat state
  const [chatMessages, setChatMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! I'm Aniruddha's AI assistant. Ask me anything about his skills, experience, or projects!" }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMsg = inputMessage;
    setInputMessage('');
    setChatMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    const response = await getGeminiChatResponse(userMsg, chatMessages);
    
    setIsTyping(false);
    setChatMessages(prev => [...prev, { role: 'assistant', content: response }]);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]"></div>
       
       <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
             
             {/* Form Side */}
             <div className="space-y-12">
                <div className="space-y-4">
                  <h2 className="text-blue-500 font-mono text-sm tracking-widest uppercase">Contact</h2>
                  <h3 className="text-4xl md:text-5xl font-black">Let's build <span className="text-neon-blue">Together.</span></h3>
                  <p className="text-gray-400">
                    Have a vision? I'm currently open to freelance projects and full-time roles. Send me a message and let's discuss your ideas.
                  </p>
                </div>

                {formStatus === 'success' ? (
                  <div className="p-8 rounded-[2rem] bg-green-500/10 border border-green-500/20 text-center space-y-4">
                    <div className="w-16 h-16 bg-green-500 rounded-full mx-auto flex items-center justify-center">
                       <Send className="text-white" />
                    </div>
                    <h4 className="text-2xl font-bold text-green-500">Message Sent!</h4>
                    <p className="text-gray-400">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                    <button onClick={() => setFormStatus('idle')} className="text-sm font-bold text-white underline underline-offset-4">Send another message</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-gray-500 ml-4">Name</label>
                        <input 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="John Doe"
                          className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase text-gray-500 ml-4">Email</label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="john@example.com"
                          className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors" 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase text-gray-500 ml-4">Message</label>
                      <textarea 
                        rows={5}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="Tell me about your project..."
                        className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
                      ></textarea>
                    </div>
                    <button 
                      type="submit" 
                      disabled={formStatus === 'submitting'}
                      className="group relative w-full px-8 py-4 bg-white text-black font-black rounded-2xl overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-white transition-colors">
                        {formStatus === 'submitting' ? <Loader2 className="animate-spin" /> : 'Send Message'}
                      </span>
                    </button>
                  </form>
                )}
             </div>

             {/* AI Chat Side */}
             <div className="h-[600px] flex flex-col bg-[#080808] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                <div className="p-6 bg-white/5 border-b border-white/10 flex items-center gap-3">
                   <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <Bot size={20} className="text-white" />
                   </div>
                   <div>
                      <h4 className="font-bold flex items-center gap-2">Aniruddha AI <Sparkles size={14} className="text-yellow-400" /></h4>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Always Online</span>
                      </div>
                   </div>
                </div>

                <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-6 scroll-smooth">
                   {chatMessages.map((msg, i) => (
                     <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white/5 border border-white/10 rounded-tl-none'}`}>
                           <p className="text-sm leading-relaxed">{msg.content}</p>
                        </div>
                     </div>
                   ))}
                   {isTyping && (
                     <div className="flex justify-start">
                        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none flex gap-1">
                           <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                           <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                           <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                        </div>
                     </div>
                   )}
                </div>

                <div className="p-6 bg-white/5 border-t border-white/10">
                   <div className="relative">
                      <input 
                        type="text" 
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Ask me something..."
                        className="w-full pl-6 pr-14 py-4 bg-black border border-white/10 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors text-sm"
                      />
                      <button 
                        onClick={handleSendMessage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-colors"
                      >
                        <Send size={18} />
                      </button>
                   </div>
                   <p className="text-[10px] text-gray-500 text-center mt-4 uppercase font-bold tracking-widest">Powered by Gemini 1.5 Flash</p>
                </div>
             </div>

          </div>
       </div>
    </section>
  );
};

export default Contact;
