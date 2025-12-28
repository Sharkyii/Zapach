import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, User, Bot, Loader2, CheckCircle } from 'lucide-react'
import { motion, AnimatePresence, useDragControls } from 'framer-motion'
import { clsx } from 'clsx'

interface Message {
    role: 'user' | 'assistant'
    content: string
    isComplete?: boolean
}

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false)
    const [input, setInput] = useState('')
    const [messages, setMessages] = useState<Message[]>([
        { role: 'assistant', content: 'Welcome to Zapach International. I am your assistant. How can I help you today regarding our essential oils or any other products?' }
    ])
    const [isLoading, setIsLoading] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const dragControls = useDragControls()

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages, isLoading])

    const handleSend = async (e?: React.FormEvent, override?: string) => {
        if (e) e.preventDefault()
        const userMessage = (override || input).trim()
        if (!userMessage || isLoading) return

        setInput('')
        setMessages(prev => [...prev, { role: 'user', content: userMessage }])
        setIsLoading(true)

        try {
            const response = await fetch('/api/chatbot', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMessage, history: messages }),
            })

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                console.error('Chatbot API error:', errorData);
                throw new Error(errorData.details || errorData.message || 'Failed to fetch');
            }

            const data = await response.json()
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: data.reply,
                isComplete: data.event?.type === 'DATA_SAVED'
            }])
        } catch (error: any) {
            console.error('Chatbot error:', error)
            setMessages(prev => [...prev, { role: 'assistant', content: error.message || "I'm sorry, I'm having trouble connecting right now." }])
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className={clsx(
            "fixed z-[1000] font-['Montserrat'] transition-all duration-500",
            isOpen ? "inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm sm:bg-transparent sm:backdrop-blur-none sm:inset-auto sm:bottom-[30px] sm:right-[30px]" : "bottom-[30px] right-[30px]"
        )}>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        drag
                        dragControls={dragControls}
                        dragListener={false}
                        dragConstraints={{ left: -1000, right: 1000, top: -1000, bottom: 1000 }}
                        dragElastic={0.05}
                        dragMomentum={false}
                        initial={{ opacity: 0, scale: 0.9, y: 30, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.9, y: 30, filter: 'blur(10px)' }}
                        className="w-full h-full sm:w-[400px] sm:h-[600px] sm:mb-6 bg-white sm:bg-white/95 sm:backdrop-blur-2xl sm:rounded-[2.5rem] shadow-[0_30px_90px_rgba(0,0,0,0.25)] sm:border sm:border-white/50 flex flex-col overflow-hidden touch-none"
                    >
                        {/* Header - Drag Handle */}
                        <div
                            onPointerDown={(e) => dragControls.start(e)}
                            className="chat-header bg-gradient-to-br from-[var(--primary)] via-[#065f46] to-[#043d2e] p-6 sm:p-7 flex items-center justify-between text-white relative cursor-move select-none active:cursor-grabbing"
                        >
                            <div className="flex items-center space-x-4 relative z-10 pointer-events-none">
                                <div className="w-11 h-11 bg-white/15 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-inner overflow-hidden">
                                    <img
                                        src="/Untitled design.png"
                                        alt="Zapach Logo"
                                        className="w-8 h-8 object-contain rounded-full"
                                    />
                                </div>
                                <div className="sm:block">
                                    <h3 className="font-['Playfair_Display'] font-bold text-xl tracking-tight">Zapach Concierge</h3>
                                    <div className="flex items-center space-x-2 mt-0.5">
                                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                                        <span className="text-[10px] uppercase tracking-widest font-bold opacity-70">Expert Assistant</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsOpen(false);
                                }}
                                className="bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-all active:scale-90 pointer-events-auto"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-grow overflow-y-auto p-5 sm:p-6 space-y-6 bg-transparent custom-scrollbar">
                            {messages.map((m, idx) => (
                                <div key={idx} className={clsx('flex flex-col', m.role === 'user' ? 'items-end' : 'items-start')}>
                                    <div className={clsx('max-w-[88%] p-4 rounded-2xl text-[14px] leading-relaxed shadow-sm transition-all duration-300',
                                        m.role === 'user'
                                            ? 'bg-gradient-to-br from-[#d4af37] to-[#b8860b] text-white rounded-tr-none'
                                            : 'bg-white text-[var(--dark)] border border-gray-100 rounded-tl-none')}>
                                        {m.content}
                                        {m.isComplete && (
                                            <div className="mt-3 flex items-center space-x-2 text-emerald-700 font-bold text-[10px] uppercase tracking-wider bg-emerald-50/80 backdrop-blur-sm p-2 rounded-xl border border-emerald-100/50 shadow-inner">
                                                <CheckCircle size={14} className="text-emerald-500" />
                                                <span>Request Logged Successfully</span>
                                            </div>
                                        )}
                                    </div>
                                    {/* Quick Actions for the first greeting */}
                                    {idx === 0 && messages.length === 1 && (
                                        <div className="mt-8 grid grid-cols-1 gap-4 w-full animate-in fade-in slide-in-from-bottom-5 duration-1000">
                                            <button
                                                onClick={() => handleSend(undefined, "I want to make a product inquiry")}
                                                className="group relative overflow-hidden w-full text-left p-4.5 rounded-2xl border border-[var(--primary)]/20 text-[var(--dark)] hover:border-[var(--primary)] transition-all bg-white/50 hover:bg-emerald-50/50 shadow-sm"
                                            >
                                                <div className="flex items-center justify-between relative z-10">
                                                    <div>
                                                        <span className="block font-bold text-[15px] text-[var(--primary)]">Product Inquiry</span>
                                                        <span className="block text-[11px] text-gray-500 mt-1 font-medium">Pricing, availability & bulk orders</span>
                                                    </div>
                                                    <Send size={18} className="text-[var(--primary)] opacity-40 group-hover:opacity-100 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                                                </div>
                                                <div className="absolute left-0 top-0 w-1.5 h-full bg-[var(--primary)] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                                            </button>
                                            <button
                                                onClick={() => handleSend(undefined, "I want to file a complaint/feedback")}
                                                className="group relative overflow-hidden w-full text-left p-4.5 rounded-2xl border border-red-50 text-[var(--dark)] hover:border-red-200 transition-all bg-white/50 hover:bg-red-50/30 shadow-sm"
                                            >
                                                <div className="flex items-center justify-between relative z-10">
                                                    <div>
                                                        <span className="block font-bold text-[15px] text-red-600">Complaint / Feedback</span>
                                                        <span className="block text-[11px] text-gray-500 mt-1 font-medium">Talk to us about your experience</span>
                                                    </div>
                                                    <Send size={18} className="text-red-500 opacity-40 group-hover:opacity-100 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                                                </div>
                                                <div className="absolute left-0 top-0 w-1.5 h-full bg-red-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-2xl w-max shadow-sm border border-gray-50">
                                    <div className="flex space-x-1">
                                        <div className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full animate-bounce [animation-delay:-0.3s]" />
                                        <div className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full animate-bounce [animation-delay:-0.15s]" />
                                        <div className="w-1.5 h-1.5 bg-[var(--primary)] rounded-full animate-bounce" />
                                    </div>
                                    <span className="text-[10px] uppercase tracking-widest font-black text-[var(--primary)]">Synthesizing</span>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-5 sm:p-6 bg-white border-t border-gray-100/50 pb-safe">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    handleSend();
                                }}
                                className="flex items-center space-x-3 bg-gray-50/50 p-1.5 rounded-2xl border border-gray-200 shadow-inner group transition-all focus-within:bg-white focus-within:border-[var(--primary)]/40 focus-within:shadow-[0_0_20px_rgba(5,150,105,0.1)]"
                            >
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Tell us what you need..."
                                    className="flex-grow bg-transparent border-none rounded-xl px-4 py-2 text-[16px] focus:ring-0 outline-none placeholder:text-gray-400 font-medium"
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim() || isLoading}
                                    className="bg-gradient-to-br from-[var(--primary)] to-[#065f46] text-white p-3.5 rounded-xl hover:shadow-xl transition-all active:scale-95 disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed"
                                >
                                    {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!isOpen && (
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    className="w-[65px] h-[65px] bg-gradient-to-br from-[var(--primary)] to-[#043d2e] text-white rounded-full flex items-center justify-center shadow-[0_15px_40px_rgba(6,78,59,0.4)] hover:shadow-[0_20px_50px_rgba(6,78,59,0.5)] transition-all border-2 border-white/20 group"
                    title="Chat with us"
                >
                    <MessageCircle size={28} className="text-[var(--secondary)] group-hover:rotate-12 transition-transform" />
                </motion.button>
            )}
        </div>

    )
}
