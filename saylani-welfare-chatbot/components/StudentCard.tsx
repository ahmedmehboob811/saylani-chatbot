
import React, { useMemo } from 'react';
import type { Student } from '../types';
import SaylaniLogo from './icons/SaylaniLogo';

interface StudentCardProps {
  student: Student;
}

const StudentCard: React.FC<StudentCardProps> = ({ student }) => {
    const studentId = useMemo(() => `SMIT-${Math.floor(100000 + Math.random() * 900000)}`, []);

  return (
    <div className="ml-14 max-w-sm w-full bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 transform hover:scale-105 transition-transform duration-300">
      <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 flex items-center justify-between">
        <div className="flex items-center">
            <SaylaniLogo className="w-10 h-10 text-white" />
            <h2 className="ml-3 text-white text-lg font-bold">Student ID Card</h2>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden border-2 border-green-500">
                <svg className="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path></svg>
            </div>
            <div>
                <p className="text-xl font-bold text-gray-800">{student.name}</p>
                <p className="text-sm text-gray-500">{studentId}</p>
            </div>
        </div>
        <div className="mt-5 border-t pt-4">
            <p className="text-xs text-gray-500 uppercase font-semibold">Course</p>
            <p className="text-md font-medium text-gray-800">{student.course}</p>
            <p className="text-xs text-gray-500 uppercase font-semibold mt-3">Contact</p>
            <p className="text-md font-medium text-gray-800">{student.contact}</p>
        </div>
      </div>
       <div className="bg-gray-100 px-5 py-2">
            <p className="text-xs text-center text-gray-500">Saylani Mass IT Training Program</p>
       </div>
    </div>
  );
};

export default StudentCard;
