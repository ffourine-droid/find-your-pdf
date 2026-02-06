
import React from 'react';

interface SettingsModalProps {
  onClose: () => void;
  onClearLibrary: () => void;
  isDriveConnected: boolean;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose, onClearLibrary, isDriveConnected }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Application Settings</h2>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-8 space-y-8">
          {/* Account Section */}
          <section>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Account & Security</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${isDriveConnected ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                  <span className="text-sm font-semibold text-gray-700">Google Drive Integration</span>
                </div>
                <span className="text-xs font-medium text-gray-500">
                  {isDriveConnected ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="text-xs text-gray-500">
                Your data is stored locally in your browser and synced to your private Google Drive app folder if connected.
              </p>
            </div>
          </section>

          {/* Preferences Section */}
          <section>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Library Preferences</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-800">Auto-organize files</p>
                  <p className="text-xs text-gray-500">Automatically categorize newly added books.</p>
                </div>
                <div className="w-12 h-6 bg-slate-800 rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </section>

          {/* Danger Zone Section */}
          <section>
            <h3 className="text-xs font-bold text-red-400 uppercase tracking-widest mb-4">Danger Zone</h3>
            <button 
              onClick={() => {
                if (confirm('Are you sure you want to clear your entire local library? This will not affect files in Google Drive.')) {
                  onClearLibrary();
                  onClose();
                }
              }}
              className="w-full p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-between group hover:bg-red-100 transition-colors"
            >
              <div className="flex items-center space-x-3 text-red-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span className="text-sm font-bold">Clear Local Library</span>
              </div>
              <svg className="w-5 h-5 text-red-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </section>
        </div>

        <div className="p-6 bg-gray-50 text-center">
          <p className="text-[10px] text-gray-400 font-medium">LibriVault v1.0.4 • Privacy Focused • Offline Ready</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
