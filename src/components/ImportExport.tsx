
import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface ImportExportProps {
  onImport: (jsonData: string) => Promise<boolean>;
  onExport: () => string;
  showLabels: boolean;
}

const ImportExport = ({ onImport, onExport, showLabels }: ImportExportProps) => {
  // Since we're removing the ImportExport component entirely,
  // we'll just return null to hide it completely
  return null;
};

export default ImportExport;
