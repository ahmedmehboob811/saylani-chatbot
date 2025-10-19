
import React, { useState } from 'react';
import type { Student } from '../types';

interface RegistrationFormProps {
  courses: string[];
  onSubmit: (student: Omit<Student, 'id'>) => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ courses, onSubmit }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [course, setCourse] = useState(courses[0] || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && contact.trim() && course) {
      onSubmit({ name, contact, course });
    }
  };

  return (
    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg shadow-sm ml-14 max-w-sm">
      <h3 className="text-lg font-semibold text-blue-800 mb-3">SMIT Registration</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., John Doe"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">Contact (Email/Phone)</label>
          <input
            id="contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="e.g., johndoe@example.com"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label htmlFor="course" className="block text-sm font-medium text-gray-700 mb-1">Select Course</label>
          <select
            id="course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          >
            {courses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <button
          type="submit"
          className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
