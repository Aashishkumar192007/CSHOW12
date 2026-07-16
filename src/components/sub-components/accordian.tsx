import React, { useState } from 'react';

interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  groupName: string;
  items: AccordionItem[];
}

export const Accordion: React.FC<AccordionProps> = ({ groupName, items }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0); // Default first item open

  const toggleAccordion = (index: number) => {
    setActiveIndex(prev => (prev === index ? null : index));
  };

  return (
    <div className={`accordion-group ${groupName}`}>
      {items.map((item, index) => (
        <div
          key={index}
          className={`accordion ${activeIndex === index ? 'active' : ''}`}
        >
          <div
            className="accordion-title cursor-pointer font-semibold p-3 border-b"
            onClick={() => toggleAccordion(index)}
          >
            {item.title}
          </div>
          <div
            className="accordion-content overflow-hidden transition-all duration-300 ease-in-out"
            style={{ display: activeIndex === index ? 'block' : 'none' }}
          >
            <div className="p-3">{item.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
};
