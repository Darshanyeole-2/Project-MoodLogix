import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your MoodLogix assistant. How are you feeling today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleInputChange = (e) => {
    setInputMessage(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response (in real app, this would call your Spring Boot backend)
    setTimeout(() => {
      generateAIResponse(inputMessage);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    let response = '';

    // Simple response logic - in real app, this would use OpenAI API through your backend
    if (lowerMessage.includes('sad') || lowerMessage.includes('unhappy') || lowerMessage.includes('depressed')) {
      response = "I'm sorry to hear you're feeling down. Remember that it's okay to not be okay. Would you like to talk about what's bothering you?";
    } 
    else if (lowerMessage.includes('happy') || lowerMessage.includes('good') || lowerMessage.includes('great')) {
      response = "That's wonderful to hear! 😊 It's great that you're feeling positive. What's contributing to your good mood today?";
    }
    else if (lowerMessage.includes('anxious') || lowerMessage.includes('nervous') || lowerMessage.includes('worried')) {
      response = "Anxiety can be challenging. Try taking deep breaths - inhale for 4 seconds, hold for 4, exhale for 4. Would you like to discuss what's causing these feelings?";
    }
    else if (lowerMessage.includes('angry') || lowerMessage.includes('frustrated') || lowerMessage.includes('mad')) {
      response = "Anger is a natural emotion. Sometimes taking a short walk or writing down your thoughts can help. Would you like to explore what triggered these feelings?";
    }
    else if (lowerMessage.includes('tired') || lowerMessage.includes('exhausted') || lowerMessage.includes('fatigued')) {
      response = "It sounds like you could use some rest. Remember that self-care is important. Have you been getting enough sleep lately?";
    }
    else if (lowerMessage.includes('stress') || lowerMessage.includes('overwhelmed')) {
      response = "Stress can be overwhelming. Breaking tasks into smaller steps and prioritizing can help. What's been causing you stress recently?";
    }
    else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
      response = "You're welcome! I'm here to support you whenever you need to talk. How else can I assist you today?";
    }
    else {
      response = "Thank you for sharing. I'm here to listen and help you reflect on your emotions. Would you like to tell me more about how you're feeling?";
    }

    const aiMessage = {
      id: Date.now() + 1,
      text: response,
      sender: 'ai',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMessage]);
  };

  const quickReplies = [
    "I'm feeling anxious today",
    "I've been really happy lately",
    "I'm struggling with stress",
    "I'm not sure how I feel"
  ];

  const handleQuickReply = (reply) => {
    setInputMessage(reply);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="chatbot-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="chatbot-header text-center mb-4">
              <h1>AI Emotional Support</h1>
              <p className="text-muted">Talk about your feelings and get reflective support</p>
            </div>

            <div className="chat-container card">
              <div className="card-body">
                <div className="chat-messages">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`message ${message.sender === 'user' ? 'user-message' : 'ai-message'}`}
                    >
                      <div className="message-content">
                        <div className="message-text">{message.text}</div>
                        <div className="message-time">
                          {formatTime(message.timestamp)}
                        </div>
                      </div>
                      {message.sender === 'ai' && (
                        <div className="ai-avatar">
                          <i className="fas fa-robot"></i>
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="message ai-message">
                      <div className="message-content">
                        <div className="typing-indicator">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </div>
                      <div className="ai-avatar">
                        <i className="fas fa-robot"></i>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {messages.length === 1 && (
                  <div className="quick-replies">
                    <p className="quick-replies-label">Quick starters:</p>
                    <div className="quick-replies-buttons">
                      {quickReplies.map((reply, index) => (
                        <button
                          key={index}
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => handleQuickReply(reply)}
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="chat-input-form">
                  <div className="input-group">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={handleInputChange}
                      placeholder="Type your message here..."
                      className="form-control"
                      disabled={isTyping}
                    />
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={!inputMessage.trim() || isTyping}
                    >
                      <i className="fas fa-paper-plane"></i>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="chatbot-info mt-4">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">
                    <i className="fas fa-info-circle me-2"></i>
                    About AI Support
                  </h5>
                  <p className="card-text">
                    This chatbot provides emotional support and reflective listening using AI technology. 
                    It's designed to help you process your feelings, not replace professional mental health care.
                  </p>
                  <div className="alert alert-warning mb-0">
                    <small>
                      <i className="fas fa-exclamation-triangle me-2"></i>
                      If you're experiencing a mental health emergency, please contact emergency services or a mental health professional.
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;



// import React, { useState } from "react";

// export default function Chatbot() {
//   const [input, setInput] = useState("");
//   const [messages, setMessages] = useState([]);

//   // ✅ Use Vite environment variable
//   const API_KEY = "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";

//   const handleSend = async () => {
//     if (!input.trim()) return;

//     // Show user message
//     const userMsg = { role: "user", content: input };
//     setMessages((prev) => [...prev, userMsg]);

//     try {
//       const res = await fetch("https://api.openai.com/v1/chat/completions", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${API_KEY}`,
//         },
//         body: JSON.stringify({
//           model: "gpt-4o-mini",
//           messages: [{ role: "user", content: input }],
//         }),
//       });

//       const data = await res.json();

//       const botReply = data.choices?.[0]?.message?.content || "No response";
//       setMessages((prev) => [...prev, { role: "assistant", content: botReply }]);
//     } catch (err) {
//       console.error(err);
//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", content: "Error fetching response." },
//       ]);
//     }

//     setInput("");
//   };

//   return (
//     <div className="flex flex-col max-w-md mx-auto mt-10 border rounded-2xl shadow-lg p-4 bg-white">
//       <h2 className="text-xl font-bold mb-4 text-center">Chatbot</h2>

//       <div className="flex flex-col gap-2 overflow-y-auto max-h-80 border p-2 rounded-lg mb-3">
//         {messages.map((m, i) => (
//           <div
//             key={i}
//             className={`p-2 rounded-lg ${
//               m.role === "user"
//                 ? "bg-blue-100 self-end"
//                 : "bg-gray-100 self-start"
//             }`}
//           >
//             {m.content}
//           </div>
//         ))}
//       </div>

//       <div className="flex gap-2">
//         <input
//           type="text"
//           className="flex-1 border rounded-lg p-2"
//           placeholder="Type your message..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//         />
//         <button
//           onClick={handleSend}
//           className="bg-blue-500 text-white rounded-lg px-4 py-2 hover:bg-blue-600"
//         >
//           Send
//         </button>
//       </div>
//     </div>
//   );
// }
