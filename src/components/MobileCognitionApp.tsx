
import { useState } from 'react';
import { items } from '../data/cognitionItems';

type Item = typeof items[number];

const MobileCognitionApp = () => {
  const [view, setView] = useState<'feed' | 'directory'>('feed');
  const [filter, setFilter] = useState<string>('全部');

  const filteredItems = filter === '全部' ? items : items.filter(item => item.module === filter);

  return (
    <div className="h-screen w-full flex flex-col bg-gray-100 overflow-hidden">
      {view === 'feed' ? (
        <FeedView items={filteredItems} />
      ) : (
        <DirectoryView items={filteredItems} setFilter={setFilter} currentFilter={filter} />
      )}
      
      <div className="h-16 border-t bg-white flex justify-around items-center">
        <button onClick={() => setView('feed')} className={`p-2 ${view === 'feed' ? 'text-blue-500' : 'text-gray-500'}`}>Feed</button>
        <button onClick={() => setView('directory')} className={`p-2 ${view === 'directory' ? 'text-blue-500' : 'text-gray-500'}`}>Directory</button>
      </div>
    </div>
  );
};

const FeedView = ({ items }: { items: Item[] }) => {
  return (
    <div className="flex-1 overflow-y-scroll snap-y snap-mandatory scroll-smooth">
      {items.map(item => (
        <div key={item.id} className="h-full snap-start p-6 flex flex-col justify-center bg-white border-b">
          <div className="text-sm text-blue-500 mb-2">{item.module} - Top {item.rank}</div>
          <h2 className="text-3xl font-bold mb-4">{item.title}</h2>
          <p className="text-lg text-gray-700 mb-6">{item.desc}</p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">为什么重要</h4>
            <p className="text-gray-600">{item.why}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

const DirectoryView = ({ items, setFilter, currentFilter }: { items: Item[], setFilter: (f: string) => void, currentFilter: string }) => {
  const modules = ['全部', '信息判断', '表达论证', '问题求解', '学习方法', '情绪自控', '沟通协作', 'AI素养'];
  
  return (
    <div className="flex-1 overflow-y-auto p-4">
      <div className="flex gap-2 overflow-x-auto mb-4 pb-2">
        {modules.map(m => (
          <button 
            key={m} 
            onClick={() => setFilter(m)} 
            className={`px-4 py-2 rounded-full whitespace-nowrap ${currentFilter === m ? 'bg-blue-500 text-white' : 'bg-white border'}`}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="space-y-4">
        {items.map(item => (
          <div key={item.id} className="p-4 bg-white rounded-xl shadow-sm border">
            <h3 className="font-bold">{item.title}</h3>
            <p className="text-sm text-gray-500">{item.module}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MobileCognitionApp;
