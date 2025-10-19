
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import type { Message, Student, Donation } from './types';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import SaylaniLogo from './components/icons/SaylaniLogo';
import { SYSTEM_INSTRUCTION, INITIAL_BOT_MESSAGE, AVAILABLE_COURSES } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([INITIAL_BOT_MESSAGE]);
  const [chat, setChat] = useState<Chat | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [showDonationForm, setShowDonationForm] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [showStudentCard, setShowStudentCard] = useState(false);
  const [studentData, setStudentData] = useState<Student | null>(null);

  useEffect(() => {
    const initChat = () => {
      try {
        if (!process.env.API_KEY) {
          throw new Error("API_KEY environment variable not set.");
        }
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const chatSession = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
          },
        });
        setChat(chatSession);
      } catch (error) {
        console.error("Failed to initialize chat:", error);
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          text: "Error: Could not initialize the chatbot. Please ensure the API key is configured correctly.",
          sender: 'bot'
        }]);
      }
    };
    initChat();
  }, []);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || !chat) return;

    const userMessage: Message = { id: Date.now().toString(), text, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    let botResponseText = '';
    
    try {
      const result = await chat.sendMessageStream({ message: text });
      
      let intermediateMessageId = `bot-streaming-${Date.now()}`;
      setMessages(prev => [...prev, { id: intermediateMessageId, text: '...', sender: 'bot' }]);

      for await (const chunk of result) {
        botResponseText += chunk.text;
        setMessages(prev => prev.map(msg => 
          msg.id === intermediateMessageId ? { ...msg, text: botResponseText + '...' } : msg
        ));
      }

      setMessages(prev => prev.map(msg => 
        msg.id === intermediateMessageId ? { ...msg, text: botResponseText } : msg
      ));
      
      if (botResponseText.includes('[DONATE_FORM]')) {
        setShowDonationForm(true);
      }
      if (botResponseText.includes('[REGISTER_FORM]')) {
        setShowRegistrationForm(true);
      }

    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: Message = { id: Date.now().toString(), text: "Sorry, I encountered an error. Please try again.", sender: 'bot' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDonationSubmit = (donation: Donation) => {
    setShowDonationForm(false);
    const confirmationMessage: Message = {
      id: Date.now().toString(),
      sender: 'bot',
      text: `Thank you for your generous donation of ${donation.type === 'Cash' ? `$${donation.amount}` : donation.amount} of ${donation.type}! Your support makes a huge difference.`
    };
    setMessages(prev => [...prev, confirmationMessage]);
  };

  const handleRegistrationSubmit = (student: Student) => {
    setStudentData(student);
    setShowRegistrationForm(false);
    setShowStudentCard(true);
    const confirmationMessage: Message = {
      id: Date.now().toString(),
      sender: 'bot',
      text: "Congratulations! You are now registered. Here is your student ID card."
    };
    setMessages(prev => [...prev, confirmationMessage]);
  };

  return (
    <div className="flex flex-col h-screen max-w-3xl mx-auto bg-white shadow-2xl rounded-lg my-4 font-sans">
      <header className="flex items-center p-4 border-b-2 border-green-600 bg-green-500 text-white rounded-t-lg">
        <SaylaniLogo className="w-12 h-12 mr-4"/>
        <div>
            <h1 className="text-2xl font-bold">Saylani Welfare Trust</h1>
            <p className="text-sm">Your AI Assistant</p>
        </div>
      </header>
      <ChatWindow
        messages={messages}
        isLoading={isLoading}
        showDonationForm={showDonationForm}
        onDonationSubmit={handleDonationSubmit}
        showRegistrationForm={showRegistrationForm}
        onRegistrationSubmit={handleRegistrationSubmit}
        availableCourses={AVAILABLE_COURSES}
        showStudentCard={showStudentCard}
        studentData={studentData}
      />
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default App;
