
import React from 'react';

interface ShareableLinkProps {
  publicId: string | null;
}

const ShareableLink = ({ publicId }: ShareableLinkProps) => {
  if (!publicId) return null;
  
  const getShareableUrl = () => {
    return `${window.location.origin}/public/${publicId}`;
  };
  
  return (
    <div className="mt-8 p-4 border border-black bg-gray-100">
      <p className="text-xs mb-2 uppercase font-mono">Shareable Profile Link:</p>
      <p className="text-sm font-mono break-all">{getShareableUrl()}</p>
    </div>
  );
};

export default ShareableLink;
