
import React from 'react';
import { Book } from '../types';

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(book)}
      className="group bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img 
          src={book.coverImage} 
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            book.type === 'pdf' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
          }`}>
            {book.type}
          </span>
        </div>
      </div>
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="font-semibold text-gray-900 line-clamp-1">{book.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-1 mb-2">{book.author}</p>
        <div className="mt-auto pt-2 flex items-center justify-between text-[11px] text-gray-400 font-medium">
          <span>{book.fileSize}</span>
          <span>{book.dateAdded}</span>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
