import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, User, Bot, Paperclip, Smile } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const MOCK_MESSAGES = [
    { id: 1, type: "bot", text: "Hello! How can I help you today?" },
    { id: 2, type: "user", text: "I'm looking for information about your pricing plans." },
    { id: 3, type: "bot", text: "Sure, I can help with that. We have three tiers: Starter, Pro, and Enterprise. Which one are you interested in?" },
]

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState(MOCK_MESSAGES)
    const [inputValue, setInputValue] = useState("")
    const [isTyping, setIsTyping] = useState(false)
    const messagesEndRef = useRef(null)

    const toggleChat = () => setIsOpen(!isOpen)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        if (isOpen) {
            scrollToBottom()
        }
    }, [isOpen, messages, isTyping])

    const handleSendMessage = (e) => {
        e.preventDefault()
        if (!inputValue.trim()) return

        const newMessage = {
            id: messages.length + 1,
            type: "user",
            text: inputValue,
        }

        setMessages([...messages, newMessage])
        setInputValue("")
        setIsTyping(true)

        // Simulate bot response
        setTimeout(() => {
            setIsTyping(false)
            setMessages((prev) => [
                ...prev,
                {
                    id: prev.length + 1,
                    type: "bot",
                    text: "Thanks for your message! This is a demo, so I can't actually answer, but I look great doing it!",
                },
            ])
        }, 2000)
    }

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 font-sans antialiased">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="w-[380px] h-[600px] flex flex-col rounded-3xl border border-white/40 bg-white/60 dark:bg-black/40 backdrop-blur-xl shadow-2xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-white/20 bg-white/30 dark:bg-black/20 backdrop-blur-md">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-blue-400 flex items-center justify-center text-white shadow-lg">
                                        <Bot size={24} />
                                    </div>
                                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-400 border-2 border-white dark:border-black rounded-full shadow-sm"></span>
                                </div>
                                <div className="space-y-0.5">
                                    <h3 className="font-semibold text-base text-slate-800 dark:text-slate-100">
                                        AI Assistant
                                    </h3>
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                        Always here to help
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={toggleChat}
                                className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors rounded-full hover:bg-slate-100/50 dark:hover:bg-slate-800/50"
                            >
                                <X size={24} strokeWidth={1.5} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800 scrollbar-track-transparent">
                            {messages.map((message) => (
                                <motion.div
                                    key={message.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={cn(
                                        "flex w-full max-w-[85%]",
                                        message.type === "user" ? "ml-auto justify-end" : "mr-auto justify-start"
                                    )}
                                >
                                    <div
                                        className={cn(
                                            "p-4 rounded-3xl text-sm leading-relaxed shadow-sm relative group",
                                            message.type === "user"
                                                ? "bg-gradient-to-br from-primary to-indigo-500 text-white rounded-br-sm shadow-indigo-500/20"
                                                : "bg-white/40 dark:bg-white/5 text-slate-800 dark:text-slate-100 border border-white/40 dark:border-white/10 rounded-bl-sm backdrop-blur-md"
                                        )}
                                    >
                                        {message.text}
                                    </div>
                                </motion.div>
                            ))}

                            {/* Thinking Indicator */}
                            {isTyping && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="mr-auto justify-start flex w-full max-w-[85%]"
                                >
                                    <div className="p-4 rounded-3xl rounded-bl-sm bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 backdrop-blur-md flex items-center gap-1.5 h-[52px]">
                                        <motion.span
                                            className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-500"
                                            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                                            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                                        />
                                        <motion.span
                                            className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-500"
                                            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                                            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                                        />
                                        <motion.span
                                            className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-500"
                                            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                                            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                                        />
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-white/20 bg-white/30 dark:bg-black/20 backdrop-blur-md">
                            <form
                                onSubmit={handleSendMessage}
                                className="flex items-center gap-2 bg-white/40 dark:bg-black/20 border border-white/40 dark:border-white/10 rounded-full px-2 py-2 shadow-inner focus-within:ring-2 focus-within:ring-primary/20 transition-all duration-500 backdrop-blur-md"
                            >
                                <button
                                    type="button"
                                    className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                                >
                                    <Paperclip size={20} strokeWidth={1.5} />
                                </button>
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="Type a message..."
                                    className="flex-1 bg-transparent border-none focus:outline-none text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 h-10"
                                />
                                <button
                                    type="submit"
                                    disabled={!inputValue.trim()}
                                    className={cn(
                                        "p-2 rounded-full transition-all duration-500 flex items-center justify-center w-10 h-10",
                                        inputValue.trim()
                                            ? "bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary/90 scale-100"
                                            : "bg-slate-200/50 dark:bg-slate-800/50 text-slate-400 scale-90 cursor-not-allowed"
                                    )}
                                >
                                    <Send size={18} strokeWidth={2} className={cn("transition-transform duration-300", inputValue.trim() && "translate-x-0.5")} />
                                </button>
                            </form>
                            <div className="text-center mt-3">
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 tracking-wide font-medium">
                                    Powered by <span className="text-primary/80">chatty</span>
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Trigger Button */}
            <motion.button
                onClick={toggleChat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-indigo-500 text-white shadow-xl shadow-primary/30 transition-all duration-500 hover:shadow-primary/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
                <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                            transition={{ duration: 0.3 }}
                        >
                            <X size={32} strokeWidth={1.5} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="chat"
                            initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                            transition={{ duration: 0.3 }}
                        >
                            <MessageCircle size={32} strokeWidth={1.5} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    )
}
