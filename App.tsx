import React, { useState } from 'react';
import { InvoiceBuilder } from './components/InvoiceBuilder';
import { AiImageEditor } from './components/AiImageEditor';
import { FileText, Wand2 } from 'lucide-react';

enum AppTab {
  INVOICE = 'INVOICE',
  AI_EDITOR = 'AI_EDITOR'
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.INVOICE);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header / Navigation */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                ش
              </div>
              <span className="font-bold text-xl text-gray-800 hidden sm:block">
                سیستم هوشمند فاکتور
              </span>
            </div>
            
            <nav className="flex space-x-reverse space-x-2 bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab(AppTab.INVOICE)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === AppTab.INVOICE
                    ? 'bg-white text-brand-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>فاکتور ساز</span>
              </button>
              <button
                onClick={() => setActiveTab(AppTab.AI_EDITOR)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === AppTab.AI_EDITOR
                    ? 'bg-white text-purple-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Wand2 className="w-4 h-4" />
                <span>ویرایش هوشمند (Gemini)</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 sm:p-6 lg:p-8">
        <div className="max-w-5xl mx-auto">
          {activeTab === AppTab.INVOICE ? (
            <InvoiceBuilder />
          ) : (
            <AiImageEditor />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 mt-auto print:hidden">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>طراحی شده با React و Gemini AI</p>
        </div>
      </footer>
    </div>
  );
};

export default App;