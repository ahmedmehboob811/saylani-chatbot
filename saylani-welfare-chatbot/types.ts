
export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

export interface Student {
  name: string;
  contact: string;
  course: string;
  id: string;
}

export interface Donation {
  amount: string;
  type: 'Cash' | 'Food';
}
