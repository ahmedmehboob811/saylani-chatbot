
import React, { useRef, useEffect } from 'react';
import type { Message, Student, Donation } from '../types';
import MessageComponent from './Message';
import DonationForm from './DonationForm';
import RegistrationForm from './RegistrationForm';
import StudentCard from './StudentCard';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  showDonationForm: boolean;
  onDonationSubmit: (donation: Donation) => void;
  showRegistrationForm: boolean;
  onRegistrationSubmit: (student: Omit<Student, 'id'>) => void;
  availableCourses: string[];
  showStudentCard: boolean;
  studentData: Student | null;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  isLoading,
  showDonationForm,
  onDonationSubmit,
  showRegistrationForm,
  onRegistrationSubmit,
  availableCourses,
  showStudentCard,
  studentData,
}) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, showDonationForm, showRegistrationForm, showStudentCard]);

  return (
    <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
      <div className="flex flex-col space-y-4">
        {messages.map((msg) => (
          <MessageComponent key={msg.id} message={msg} />
        ))}
        {isLoading && <MessageComponent message={{ id: 'loading', text: 'Typing...', sender: 'bot' }} isTyping={true} />}
        {showDonationForm && <DonationForm onSubmit={onDonationSubmit} />}
        {showRegistrationForm && <RegistrationForm courses={availableCourses} onSubmit={onRegistrationSubmit} />}
        {showStudentCard && studentData && <StudentCard student={studentData} />}
      </div>
      <div ref={endOfMessagesRef} />
    </div>
  );
};

export default ChatWindow;
