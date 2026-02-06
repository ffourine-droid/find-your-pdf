
import React from 'react';
import { Book } from '../types';

interface BookViewerProps {
  book: Book;
  onClose: () => void;
}

const BookViewer: React.FC<BookViewerProps> = ({ book, onClose }) => {
  return (
    <div className="fixed inset-0 z-[70] bg-slate-900 flex flex-col animate-in fade-in duration-300">
      {/* Viewer Header */}
      <header className="flex items-center justify-between px-6 h-16 bg-slate-900/50 backdrop-blur-md border-b border-white/10 text-white">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div>
            <h2 className="font-semibold leading-tight">{book.title}</h2>
            <p className="text-xs text-slate-400">{book.author}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
            {book.type === 'pdf' ? 'Download' : 'Speed 1.0x'}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center p-8 overflow-hidden">
        {book.type === 'pdf' ? (
          <div className="w-full max-w-4xl h-full bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden">
            <div className="flex-grow flex flex-col items-center justify-center text-slate-400 space-y-4">
              {/* Simulated PDF View */}
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-lg font-medium text-slate-600">PDF Document Ready</p>
                <p className="text-sm">In a production environment, this would render the full {book.fileSize} PDF.</p>
              </div>
              <div className="w-full max-w-md space-y-2 p-8">
                <div className="h-4 bg-slate-100 rounded w-full"></div>
                <div className="h-4 bg-slate-100 rounded w-5/6"></div>
                <div className="h-4 bg-slate-100 rounded w-full"></div>
                <div className="h-4 bg-slate-100 rounded w-4/6"></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-lg flex flex-col items-center text-white space-y-12">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative w-72 h-72 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={book.coverImage} 
                  alt={book.title} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="w-full space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold">{book.title}</h3>
                <p className="text-slate-400">{book.author}</p>
              </div>

              {/* Simulated Audio Controls */}
              <div className="space-y-4">
                <div className="relative w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="absolute top-0 left-0 h-full w-1/3 bg-indigo-500 rounded-full"></div>
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                  <span>12:45</span>
                  <span>42:10</span>
                </div>
              </div>

              <div className="flex items-center justify-center space-x-12">
                <button className="text-slate-400 hover:text-white transition-colors">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.445 14.832A1 1 0 0010 14v-2.798l5.445 3.63a1 1 0 001.555-.832V5.832a1 1 0 00-1.555-.832L10 8.63V5.832a1 1 0 00-1.555-.832l-6 4a1 1 0 000 1.664l6 4z" />
                  </svg>
                </button>
                <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-xl hover:scale-105 transition-transform active:scale-95">
                  <svg className="w-10 h-10 ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </button>
                <button className="text-slate-400 hover:text-white transition-colors">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4.555 5.168A1 1 0 003 6v8a1 1 0 001.555.832L10 11.202V14a1 1 0 001.555.832l6-4a1 1 0 000-1.664l-6-4A1 1 0 0010 6v2.798l-5.445-3.63z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      
      {/* Bottom Bar for Info */}
      <footer className="h-16 bg-slate-900/50 backdrop-blur-md border-t border-white/5 flex items-center justify-center px-6">
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Securely Synced from LibriVault Cloud</p>
      </footer>
    </div>
  );
};

export default BookViewer;
