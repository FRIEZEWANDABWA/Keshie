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
    "What services do you offer?",
    "Tell me about your experience",
    "What are your rates?",
    "How long do projects take?",
    "How can I contact Keshie?",
    "Show me portfolio examples"
  ]

  const botResponses = {
    services: "Keshie offers 6 key services:\n\n🎯 Communications Strategy - Brand messaging & stakeholder engagement\n📈 Marketing Campaign Development - End-to-end campaign creation\n👥 Media Relations - Press coverage & public perception management\n✍️ Content Creation & Copywriting - Compelling content across platforms\n📸 Photography for Brand Storytelling - Professional visual content\n💻 Digital Communications - Social media & online reputation\n\nWhich service interests you most?",
    experience: "Keshie brings 6+ years of strategic communications expertise:\n\n• 2018: Started as Communications Specialist in corporate sector\n• 2020: Led marketing campaigns in non-profit sector\n• 2022: Senior Communications Manager at KOFISI\n• 2024: Independent communications consultant\n\nHer unique blend of strategic thinking + creative photography sets her apart. Want to know about specific achievements?",
    contact: "Ready to connect? Here are the best ways:\n\n📧 Email: hello@keshiemuchai.com\n💼 LinkedIn: linkedin.com/in/keshiemuchai\n📍 Location: Nairobi, Kenya (works globally)\n📝 Contact form: Available on this website\n\nI can help you get started - what type of project are you considering?",
    portfolio: "Keshie's portfolio showcases measurable impact:\n\n📊 KOFISI Brand Strategy: 150% increase in brand awareness\n🏢 Corporate Communications: 40% improvement in employee engagement\n🎗️ Non-Profit Campaign: 300% increase in donations\n📸 Executive Portraits & Brand Photography\n\nWant to see specific case studies or discuss your project?",
    pricing: "Project investment varies by scope:\n\n• Strategy Consultation: Starting from $500\n• Campaign Development: $2,000 - $10,000\n• Photography Sessions: $300 - $1,500\n• Retainer Services: Custom packages available\n\nI'd recommend scheduling a free consultation to discuss your specific needs and get accurate pricing.",
    timeline: "Typical project timelines:\n\n⚡ Brand messaging: 1-2 weeks\n📋 Communications strategy: 2-4 weeks\n📸 Photography session: 1-2 weeks\n🚀 Campaign development: 3-6 weeks\n\nUrgent projects can be expedited. What's your timeline?",
    location: "Keshie is based in Nairobi, Kenya but serves clients globally:\n\n🌍 Remote consultations via video calls\n✈️ Travel available for photography projects\n🕐 Flexible scheduling across time zones\n💻 Digital collaboration tools for seamless project management\n\nDistance is no barrier to great work!",
    default: "I'm here to help you learn about Keshie's communications and marketing expertise! I can answer questions about:\n\n• Services & pricing\n• Experience & portfolio\n• Project timelines\n• How to get started\n\nWhat would you like to know?"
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
    
    // Enhanced AI response logic
    setTimeout(() => {
      let response = botResponses.default
      const message = inputMessage.toLowerCase()
      
      if (message.includes('service') || message.includes('what do') || message.includes('offer') || message.includes('help with')) {
        response = botResponses.services
      } else if (message.includes('experience') || message.includes('background') || message.includes('years') || message.includes('qualification')) {
        response = botResponses.experience
      } else if (message.includes('contact') || message.includes('reach') || message.includes('touch') || message.includes('email') || message.includes('phone')) {
        response = botResponses.contact
      } else if (message.includes('portfolio') || message.includes('work') || message.includes('project') || message.includes('case study') || message.includes('example')) {
        response = botResponses.portfolio
      } else if (message.includes('price') || message.includes('cost') || message.includes('rate') || message.includes('budget') || message.includes('fee')) {
        response = botResponses.pricing
      } else if (message.includes('time') || message.includes('deadline') || message.includes('duration') || message.includes('when') || message.includes('how long')) {
        response = botResponses.timeline
      } else if (message.includes('location') || message.includes('where') || message.includes('nairobi') || message.includes('kenya') || message.includes('remote')) {
        response = botResponses.location
      } else if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        response = "Hello! 👋 I'm Keshie's AI assistant. I'm here to help you learn about her communications and marketing services. What would you like to know?"
      } else if (message.includes('thank') || message.includes('thanks')) {
        response = "You're welcome! 😊 Feel free to ask me anything else about Keshie's services, or use the contact form to get in touch directly."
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
        className="fixed bottom-4 right-4 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-emerald-green hover:bg-emerald-green/90 rounded-full flex items-center justify-center shadow-lg transition-colors"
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
            className="fixed bottom-24 right-4 left-4 sm:left-auto sm:right-6 z-40 sm:w-80 w-full max-w-sm mx-auto sm:mx-0 h-96 bg-charcoal/95 backdrop-blur-md rounded-xl border border-cool-grey/20 shadow-2xl flex flex-col"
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