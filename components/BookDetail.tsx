
import React from 'react';
import { Book } from '../types';

interface BookDetailProps {
  book: Book;
  onClose: () => void;
  onView: (book: Book) => void;
}

const BookDetail: React.FC<BookDetailProps> = ({ book, onClose, onView }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row">
        <div className="w-full md:w-2/5 bg-gray-100 aspect-[3/4] md:aspect-auto overflow-hidden relative">
          <img 
            src={book.coverImage} 
            alt={book.title} 
            className="w-full h-full object-cover"
          />
          <button 
            onClick={onClose}
            className="absolute top-4 left-4 p-2 bg-white/80 backdrop-blur rounded-full text-gray-900 hover:bg-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
        </div>
        
        <div className="w-full md:w-3/5 p-8 overflow-y-auto">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-1 block">
                {book.category || 'General'}
              </span>
              <h2 className="text-3xl font-serif text-gray-900 leading-tight">{book.title}</h2>
              <p className="text-lg text-gray-500 font-medium">{book.author}</p>
            </div>
            <div className="flex space-x-2">
              <button className="p-2 text-gray-400 hover:text-slate-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
              <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2 flex items-center">
                <svg className="w-4 h-4 mr-2 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                </svg>
                Book Summary
              </h4>
              <p className="text-gray-600 leading-relaxed italic border-l-4 border-slate-100 pl-4 py-1">
                {book.summary || "No description provided for this book."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {book.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-[10px] uppercase font-bold text-gray-400">Type</div>
                  <div className="text-sm font-semibold text-gray-900 uppercase">{book.type}</div>
                </div>
                <div className="h-8 w-px bg-gray-100"></div>
                <div className="text-center">
                  <div className="text-[10px] uppercase font-bold text-gray-400">Size</div>
                  <div className="text-sm font-semibold text-gray-900">{book.fileSize}</div>
                </div>
              </div>
              
              <button 
                onClick={() => onView(book)}
                className="inline-flex items-center px-8 py-3 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-900 transition-all shadow-lg shadow-gray-200"
              >
                {book.type === 'pdf' ? (
                  <>
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    View PDF
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Listen Now
                  </>
                )}
              </button>
            </div>
            
            <div className="mt-4 p-4 bg-gray-50 rounded-2xl flex items-center border border-gray-100">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-3 shadow-sm border border-gray-100">
                <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <div className="text-xs">
                <p className="font-bold text-gray-900">Synced to Google Drive</p>
                <p className="text-gray-500">MyVault/Books/{book.title.replace(/\s+/g, '_')}.{book.type}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
