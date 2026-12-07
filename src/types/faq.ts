export type FAQItem = {
  question: string;
  answer: string;
};

export type FAQCategory = {
  category: string;
  questions: FAQItem[];
};
