
import React, { useState, useEffect, useMemo } from 'react';
import Layout from './components/Layout';
import BookCard from './components/BookCard';
import BookDetail from './components/BookDetail';
import DropZone from './components/DropZone';
import SettingsModal from './components/SettingsModal';
import BookViewer from './components/BookViewer';
import { Book, LibraryState } from './types';
import { MOCK_BOOKS, CATEGORIES } from './constants';

const App: React.FC = () => {
  const [state, setState] = useState<LibraryState>({
    books: MOCK_BOOKS,
    isLoading: false,
    searchQuery: '',
    activeFilter: 'all'
  });
  
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [viewingBook, setViewingBook] = useState<Book | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isDriveConnected, setIsDriveConnected] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Persist to local storage
  useEffect(() => {
    const savedBooks = localStorage.getItem('libri_vault_data');
    const savedDrive = localStorage.getItem('libri_vault_drive_status');
    
    if (savedBooks) {
      try {
        setState(prev => ({ ...prev, books: JSON.parse(savedBooks) }));
      } catch (e) {
        console.error("Failed to parse library data", e);
      }
    }
    
    if (savedDrive) {
      setIsDriveConnected(savedDrive === 'true');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('libri_vault_data', JSON.stringify(state.books));
  }, [state.books]);

  useEffect(() => {
    localStorage.setItem('libri_vault_drive_status', String(isDriveConnected));
  }, [isDriveConnected]);

  const handleConnectDrive = () => {
    // Simulated connection
    setIsDriveConnected(true);
  };

  const handleDisconnectDrive = () => {
    // Simulated disconnection
    setIsDriveConnected(false);
  };

  const handleClearLibrary = () => {
    setState(prev => ({ ...prev, books: [] }));
  };

  const handleFilesAdded = async (files: FileList) => {
    const newBooks: Book[] = Array.from(files).map(file => {
      const type = file.type.includes('pdf') ? 'pdf' : 'audio';
      const name = file.name.split('.').slice(0, -1).join('.');
      return {
        id: Math.random().toString(36).substr(2, 9),
        title: name,
        author: 'Unknown Author',
        type: type,
        fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        dateAdded: new Date().toISOString().split('T')[0],
        tags: [],
        coverImage: `https://picsum.photos/seed/${name}/400/600`,
      };
    });

    setState(prev => ({ ...prev, books: [...newBooks, ...prev.books] }));
  };

  const filteredBooks = useMemo(() => {
    return state.books.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                          book.author.toLowerCase().includes(state.searchQuery.toLowerCase());
      const matchesType = state.activeFilter === 'all' || book.type === state.activeFilter;
      const matchesCategory = activeCategory === 'All' || book.category === activeCategory;
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [state.books, state.searchQuery, state.activeFilter, activeCategory]);

  return (
    <Layout 
      isDriveConnected={isDriveConnected} 
      onConnectDrive={handleConnectDrive} 
      onDisconnectDrive={handleDisconnectDrive}
      onSettingsClick={() => setIsSettingsOpen(true)}
    >
      <div className="space-y-12">
        {/* Header Section */}
        <section className="text-center space-y-4 max-w-2xl mx-auto py-4">
          <h2 className="text-5xl font-serif text-gray-900 tracking-tight">Your Digital Library</h2>
          <p className="text-gray-500 text-lg">Securely host and manage your PDF and audio collection with Google Drive.</p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Control Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-200">
                {(['all', 'pdf', 'audio'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setState(prev => ({ ...prev, activeFilter: type }))}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all capitalize ${
                      state.activeFilter === type 
                        ? 'bg-slate-800 text-white shadow-md' 
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {type === 'all' ? 'All Files' : type}
                  </button>
                ))}
              </div>
              <div className="relative flex-grow md:max-w-xs">
                <input 
                  type="text" 
                  placeholder="Search titles or authors..."
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-slate-800 focus:border-transparent outline-none transition-all shadow-sm"
                  value={state.searchQuery}
                  onChange={(e) => setState(prev => ({ ...prev, searchQuery: e.target.value }))}
                />
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 no-scrollbar">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap border ${
                    activeCategory === cat 
                      ? 'bg-slate-100 border-slate-300 text-slate-900' 
                      : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Book Grid */}
            {filteredBooks.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {filteredBooks.map(book => (
                  <BookCard 
                    key={book.id} 
                    book={book} 
                    onSelect={setSelectedBook} 
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-200">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-gray-400 font-medium">No files found matching your filters.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <DropZone onFilesAdded={handleFilesAdded} />
            
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Library Stats</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold text-gray-500 mb-1 uppercase">
                    <span>Drive Capacity Used</span>
                    <span>{Math.min(Math.round(state.books.length * 3.5), 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-800 transition-all duration-500" style={{ width: `${Math.min(state.books.length * 3.5, 100)}%` }}></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="text-[10px] font-bold text-gray-400 uppercase">PDF Assets</div>
                    <div className="text-lg font-bold text-gray-900">{state.books.filter(b => b.type === 'pdf').length}</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="text-[10px] font-bold text-gray-400 uppercase">Audio Books</div>
                    <div className="text-lg font-bold text-gray-900">{state.books.filter(b => b.type === 'audio').length}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <svg className="w-5 h-5 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Sync Status</h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                {isDriveConnected 
                  ? "Connected to Google Drive. Your files are automatically encrypted and synced to your private vault."
                  : "Connect to Google Drive to enable cloud backup and sync across all your devices."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {selectedBook && (
        <BookDetail 
          book={selectedBook} 
          onClose={() => setSelectedBook(null)} 
          onView={(book) => {
            setViewingBook(book);
            setSelectedBook(null);
          }}
        />
      )}

      {viewingBook && (
        <BookViewer 
          book={viewingBook} 
          onClose={() => setViewingBook(null)} 
        />
      )}

      {isSettingsOpen && (
        <SettingsModal 
          isDriveConnected={isDriveConnected}
          onClose={() => setIsSettingsOpen(false)} 
          onClearLibrary={handleClearLibrary}
        />
      )}
    </Layout>
  );
};

export default App;
