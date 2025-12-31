
import React, { useState, useMemo } from 'react';
import { Search, X, ChevronRight } from 'lucide-react';

export interface SelectionItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  tags?: string[];
  rightElement?: React.ReactNode;
}

interface SelectionModalProps {
  title: string;
  items: SelectionItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
}

const SelectionModal: React.FC<SelectionModalProps> = ({ 
  title, 
  items, 
  selectedId, 
  onSelect, 
  onClose 
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return items.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subtitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [items, searchQuery]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-sm h-[80vh] flex flex-col bg-[#e2e8f0] dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-5 duration-300">
        
        {/* Header */}
        <div className="bg-[#7c3aed] p-6 pb-8 rounded-b-[2.5rem] shadow-lg z-10 flex-shrink-0 relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>

          <h2 className="text-xl font-bold text-white text-center mb-4 relative z-10">{title}</h2>
          
          <div className="relative z-10">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <Search size={18} />
            </div>
            <input 
              type="text"
              placeholder="Search here..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-slate-900 pl-12 pr-4 py-3 rounded-full text-sm font-medium shadow-inner outline-none focus:ring-2 focus:ring-purple-300 transition-all placeholder:text-slate-400"
              autoFocus
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar -mt-4 pt-6 z-0">
          {filteredItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                onSelect(item.id);
                onClose();
              }}
              className={`w-full bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-4 transition-all duration-200 group active:scale-[0.98] ${
                selectedId === item.id ? 'ring-2 ring-[#7c3aed] border-transparent' : 'hover:border-purple-300 dark:hover:border-purple-700'
              }`}
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                {item.icon}
              </div>

              {/* Text */}
              <div className="flex-1 text-left min-w-0">
                <div className="font-bold text-slate-800 dark:text-slate-100 text-sm truncate">{item.title}</div>
                {item.subtitle && (
                   <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide truncate">{item.subtitle}</div>
                )}
              </div>

              {/* Tags / Right Element */}
              <div className="flex flex-col items-end gap-1">
                 {item.rightElement}
                 {item.tags && (
                   <div className="flex gap-1 flex-wrap justify-end">
                     {item.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-[9px] px-2 py-0.5 bg-[#7c3aed] text-white rounded-full font-medium shadow-sm">
                            {tag}
                        </span>
                     ))}
                   </div>
                 )}
              </div>
            </button>
          ))}
          
          {filteredItems.length === 0 && (
            <div className="text-center py-10 text-slate-400">
               <p>No results found</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
           <button 
             onClick={onClose}
             className="w-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-purple-500/30 transition-all active:scale-[0.98] uppercase tracking-wider text-sm"
           >
             Close
           </button>
        </div>

      </div>
    </div>
  );
};

export default SelectionModal;
