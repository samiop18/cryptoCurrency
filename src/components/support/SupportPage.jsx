import React, { useState } from 'react';
import { Search, ChevronDown, MessageSquare, LifeBuoy, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    id: 1,
    question: "How do I recover my wallet?",
    answer: "To recover your wallet, you must use the 12 or 24-word Secret Recovery Phrase provided when you first created your account. Go to the login screen, select 'Import Wallet', and enter your phrase. Never share this phrase with anyone."
  },
  {
    id: 2,
    question: "What are network gas fees?",
    answer: "Gas fees are the cost necessary to perform a transaction on the blockchain network (like Ethereum). They are paid to miners/validators for processing your request. Gas prices fluctuate based on network congestion."
  },
  {
    id: 3,
    question: "How do I revoke access from a dApp?",
    answer: "Navigate to the 'Security' page using the sidebar. Under the 'Connected dApps' section, you will see a list of all applications that currently have permissions. Click the 'Revoke Access' button next to the app you want to disconnect."
  },
  {
    id: 4,
    question: "Are my funds stored on your servers?",
    answer: "No. Nebula Wallet is non-custodial. Your private keys and funds are stored locally on your device and are encrypted. We do not have access to your funds, nor can we recover them if you lose your Secret Recovery Phrase."
  }
];

export const SupportPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      
      {/* Hero / Search Section */}
      <div className="glass-card rounded-3xl p-10 border border-white/10 relative overflow-hidden text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none -mt-40"></div>
        
        <div className="relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500/20 to-indigo-500/20 flex items-center justify-center mx-auto mb-6 border border-white/10 shadow-lg shadow-indigo-500/20">
            <LifeBuoy size={32} className="text-indigo-400" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">How can we help you?</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">Search our knowledge base or open a ticket to get assistance from our support team.</p>
          
          <div className="relative max-w-xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
              <Search size={20} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all shadow-inner text-lg"
              placeholder="Search for answers..."
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* FAQ Section */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-2xl font-bold text-white flex items-center">
            <FileText size={24} className="mr-3 text-pink-400" />
            Frequently Asked Questions
          </h3>
          
          <div className="space-y-4">
            {filteredFaqs.length === 0 ? (
              <div className="glass-card p-8 rounded-2xl text-center text-gray-400 border border-white/5">
                No results found for "{searchQuery}"
              </div>
            ) : (
              filteredFaqs.map((faq) => (
                <div 
                  key={faq.id} 
                  className="glass-card rounded-2xl border border-white/10 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                    className="w-full text-left p-6 flex justify-between items-center focus:outline-none"
                  >
                    <span className="font-semibold text-white text-lg">{faq.question}</span>
                    <ChevronDown 
                      size={20} 
                      className={`text-gray-400 transition-transform duration-300 ${expandedId === faq.id ? 'rotate-180 text-indigo-400' : ''}`} 
                    />
                  </button>
                  <AnimatePresence>
                    {expandedId === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Contact Support Card */}
        <div className="lg:col-span-1">
          <div className="glass-card rounded-3xl p-8 border border-white/10 sticky top-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2.5 bg-indigo-500/20 rounded-xl text-indigo-400 border border-indigo-500/30">
                <MessageSquare size={20} />
              </div>
              <h3 className="text-xl font-bold text-white">Contact Us</h3>
            </div>
            
            <p className="text-sm text-gray-400 mb-6">Can't find what you're looking for? Send us a message and we'll get back to you within 24 hours.</p>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Ticket submitted successfully!"); }}>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">Subject</label>
                <input
                  type="text"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                  placeholder="E.g. Transaction Issue"
                />
              </div>
              
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">Message</label>
                <textarea
                  required
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all resize-none"
                  placeholder="Describe your problem in detail..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-pink-500 text-white rounded-xl font-medium transition-all shadow-lg shadow-indigo-500/25 mt-2"
              >
                Submit Ticket
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};
