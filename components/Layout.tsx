
import React, { useState, useRef, useEffect } from 'react';

interface LayoutProps {
  children: React.ReactNode;
  isDriveConnected: boolean;
  onConnectDrive: () => void;
  onDisconnectDrive: () => void;
  onSettingsClick: () => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  isDriveConnected, 
  onConnectDrive, 
  onDisconnectDrive,
  onSettingsClick 
}) => {
  const [isStorageMenuOpen, setIsStorageMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsStorageMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 glass-panel border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center shadow-lg shadow-slate-200">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">LibriVault</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8 items-center h-full">
              <button className="text-gray-900 font-medium px-3 py-2 border-b-2 border-slate-800 h-full flex items-center">My Library</button>
              
              <div className="relative h-full flex items-center" ref={menuRef}>
                <button 
                  onClick={() => setIsStorageMenuOpen(!isStorageMenuOpen)}
                  className="group flex items-center space-x-2 text-gray-500 hover:text-gray-900 px-3 py-2 transition-colors relative"
                >
                  <span className="font-medium">Storage</span>
                  <div className={`w-2 h-2 rounded-full transition-colors ${isDriveConnected ? 'bg-green-500' : 'bg-amber-400 animate-pulse'}`}></div>
                  <svg className={`w-4 h-4 transition-transform duration-200 ${isStorageMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isStorageMenuOpen && (
                  <div className="absolute top-full right-0 mt-1 w-64 bg-white border border-gray-200 rounded-2xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-3 border-b border-gray-50">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Status</p>
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${isDriveConnected ? 'bg-green-500' : 'bg-amber-400'}`}></div>
                        <p className="text-sm font-semibold text-gray-900">
                          {isDriveConnected ? 'Drive Connected' : 'Disconnected'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="py-1">
                      {!isDriveConnected ? (
                        <button 
                          onClick={() => { onConnectDrive(); setIsStorageMenuOpen(false); }}
                          className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-slate-50 flex items-center space-x-3 transition-colors"
                        >
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 015.656 0l4 4a4 4 0 01-5.656 5.656l-1.102-1.101" />
                            </svg>
                          </div>
                          <div>
                            <p className="font-semibold">Connect Google Drive</p>
                            <p className="text-[10px] text-gray-400">Sync files across devices</p>
                          </div>
                        </button>
                      ) : (
                        <>
                          <button 
                            className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-slate-50 flex items-center space-x-3 transition-colors"
                          >
                            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                              </svg>
                            </div>
                            <div>
                              <p className="font-semibold">Sync Library Now</p>
                              <p className="text-[10px] text-gray-400">Last synced 2 mins ago</p>
                            </div>
                          </button>
                          <button 
                            onClick={() => { onDisconnectDrive(); setIsStorageMenuOpen(false); }}
                            className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-3 transition-colors"
                          >
                            <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
                              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                              </svg>
                            </div>
                            <div>
                              <p className="font-semibold">Disconnect</p>
                              <p className="text-[10px] text-red-400">Stop cloud syncing</p>
                            </div>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
              
              <button 
                onClick={onSettingsClick}
                className="text-gray-500 hover:text-gray-900 px-3 py-2 transition-colors font-medium"
              >
                Settings
              </button>
            </nav>

            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-500 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <div className="w-8 h-8 bg-gray-200 rounded-full border border-gray-300"></div>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <footer className="bg-white border-t border-gray-200 py-6 text-center text-sm text-gray-500">
        &copy; 2024 LibriVault. Secure storage for your books.
      </footer>
    </div>
  );
};

export default Layout;
