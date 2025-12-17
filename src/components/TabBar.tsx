import { useState } from 'react';

export const TabBar = () => {
  const [activeTab, setActiveTab] = useState('red');

  const tabs = [
    { id: 'red', label: '小红书' },
    { id: 'dou', label: '抖音' },
  ];

  return (
    <div className="flex p-1 mx-4 my-4 bg-gray-100 rounded-full">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex-1 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
            activeTab === tab.id
              ? 'bg-white text-primary shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};
