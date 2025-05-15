
import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface ImportExportProps {
  onImport: (jsonData: string) => Promise<boolean>;
  onExport: () => string;
  showLabels: boolean;
}

const ImportExport = ({ onImport, onExport, showLabels }: ImportExportProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [importData, setImportData] = useState('');
  const [message, setMessage] = useState('');

  const handleExport = () => {
    const data = onExport();
    navigator.clipboard.writeText(data).then(() => {
      setMessage('Data copied to clipboard');
      setTimeout(() => setMessage(''), 3000);
    });
  };

  const handleImport = async () => {
    try {
      const success = await onImport(importData);
      if (success) {
        setMessage('Data imported successfully');
        setImportData('');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Invalid data format');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      setMessage('Error importing data');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (!showLabels) {
    return null;
  }

  return (
    <div className="fixed top-4 left-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="border-2 border-black p-2 min-w-[4rem] bg-white hover:bg-black hover:text-white transition-simple text-xs uppercase"
      >
        {isOpen ? 'Close' : 'Data'}
      </button>
      
      {isOpen && (
        <div className="absolute left-0 mt-2 border-2 border-black bg-white p-4 w-64">
          <div className="space-y-4">
            <div>
              <button
                onClick={handleExport}
                className="border-2 border-black p-2 w-full bg-white hover:bg-black hover:text-white transition-simple text-xs uppercase"
              >
                Copy Data to Clipboard
              </button>
            </div>
            
            <div>
              <textarea
                value={importData}
                onChange={(e) => setImportData(e.target.value)}
                placeholder="Paste JSON data here"
                className="w-full h-24 border-2 border-black p-2 font-mono text-xs focus:outline-none"
              />
              
              <button
                onClick={handleImport}
                className="border-2 border-black p-2 w-full mt-2 bg-white hover:bg-black hover:text-white transition-simple text-xs uppercase"
              >
                Import Data
              </button>
            </div>
            
            {message && (
              <div className="text-xs border-t-2 border-black pt-2 text-center">
                {message}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImportExport;
