'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Mic } from 'lucide-react'

export function AIChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm Keshie's AI assistant. How can I help you today?",
      isBot: true,
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isListening, setIsListening] = useState(false)

  const quickReplies = [
    "Tell me about Keshie's services",
    "What's her experience?",
    "How can I get in touch?",
    "Show me her portfolio"
  ]

  const botResponses = {
    services: "Keshie offers comprehensive communications and marketing services including strategic communications, campaign development, media relations, content creation, and brand storytelling photography. Would you like to know more about any specific service?",
    experience: "Keshie has 6+ years of experience in corporate communications, brand strategy, and media relations. She's worked across corporate, non-profit, and creative sectors, with notable experience at KOFISI and various strategic communications roles.",
    contact: "You can reach Keshie through the contact form on this website, email her at hello@keshiemuchai.com, or connect on LinkedIn. She's based in Nairobi, Kenya but works with clients globally.",
    portfolio: "Keshie's portfolio includes successful brand strategy campaigns, corporate communications overhauls, non-profit awareness campaigns, and professional photography projects. You can view detailed case studies in the Portfolio section above.",
    default: "That's a great question! For detailed information about Keshie's work and services, I'd recommend checking out the relevant sections on this website or getting in touch directly through the contact form."
  }

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return

    const newMessage = {
      id: messages.length + 1,
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, newMessage])
    
    // Simple bot response logic
    setTimeout(() => {
      let response = botResponses.default
      const message = inputMessage.toLowerCase()
      
      if (message.includes('service') || message.includes('what do') || message.includes('offer')) {
        response = botResponses.services
      } else if (message.includes('experience') || message.includes('background') || message.includes('years')) {
        response = botResponses.experience
      } else if (message.includes('contact') || message.includes('reach') || message.includes('touch')) {
        response = botResponses.contact
      } else if (message.includes('portfolio') || message.includes('work') || message.includes('project')) {
        response = botResponses.portfolio
      }

      const botMessage = {
        id: messages.length + 2,
        text: response,
        isBot: true,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
    }, 1000)

    setInputMessage('')
  }

  const handleQuickReply = (reply: string) => {
    setInputMessage(reply)
    handleSendMessage()
  }

  const toggleVoiceInput = () => {
    setIsListening(!isListening)
    // Voice input functionality would be implemented here
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-emerald-green hover:bg-emerald-green/90 rounded-full flex items-center justify-center shadow-lg transition-colors"
      >
        {isOpen ? <X className="text-white" size={24} /> : <MessageCircle className="text-white" size={24} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-24 right-6 z-40 w-80 h-96 bg-charcoal/95 backdrop-blur-md rounded-xl border border-cool-grey/20 shadow-2xl flex flex-col"
          >
            {/* Chat Header */}
            <div className="p-4 border-b border-cool-grey/20">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-emerald-green/20 rounded-full flex items-center justify-center">
                  <span className="text-emerald-green text-sm font-bold">AI</span>
                </div>
                <div>
                  <h3 className="text-soft-white font-medium">Keshie's Assistant</h3>
                  <p className="text-cool-grey text-xs">Online now</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg text-sm ${
                      message.isBot
                        ? 'bg-cool-grey/20 text-soft-white'
                        : 'bg-emerald-green text-white'
                    }`}
                  >
                    {message.text}
                  </div>
                </motion.div>
              ))}

              {/* Quick Replies */}
              {messages.length === 1 && (
                <div className="space-y-2">
                  <p className="text-cool-grey text-xs">Quick questions:</p>
                  {quickReplies.map((reply, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickReply(reply)}
                      className="block w-full text-left p-2 text-xs bg-charcoal/60 hover:bg-emerald-green/20 text-cool-grey hover:text-emerald-green rounded border border-cool-grey/20 transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-cool-grey/20">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-charcoal/60 border border-cool-grey/30 rounded-lg px-3 py-2 text-soft-white text-sm focus:border-emerald-green focus:outline-none"
                />
                <button
                  onClick={toggleVoiceInput}
                  className={`p-2 rounded-lg transition-colors ${
                    isListening ? 'bg-emerald-green text-white' : 'bg-cool-grey/20 text-cool-grey hover:text-emerald-green'
                  }`}
                >
                  <Mic size={16} />
                </button>
                <button
                  onClick={handleSendMessage}
                  className="p-2 bg-emerald-green hover:bg-emerald-green/90 text-white rounded-lg transition-colors"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}