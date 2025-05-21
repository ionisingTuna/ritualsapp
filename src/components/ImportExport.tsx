
import React from 'react';

interface ImportExportProps {
  onImport: (jsonData: string) => Promise<boolean>;
  onExport: () => string;
  showLabels: boolean;
}

// This component is intentionally empty as it's not currently used in the application
const ImportExport = ({ onImport, onExport, showLabels }: ImportExportProps) => {
  return null;
};

export default ImportExport;
