import React, { useEffect, useState } from 'react';

const CampusPulseIframe: React.FC = () => {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  // Set page title when component mounts
  useEffect(() => {
    document.title = 'Campus Pulse - Campus Navigator';
    
    // Restore original title when component unmounts
    return () => {
      document.title = 'Campus Navigator';
    };
  }, []);

  return (
    <div className="w-full h-screen flex flex-col overflow-hidden">
      {!iframeLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black">
          <div className="text-white text-xl">Loading Canteen Services...</div>
        </div>
      )}
      <div className="flex-1 w-full overflow-hidden">
        <iframe 
          src="/campus-pulse/index.html" 
          title="Campus Pulse" 
          className="w-full h-full border-0"
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-modals allow-top-navigation"
          onLoad={() => setIframeLoaded(true)}
          style={{ overflow: 'hidden' }}
        />
      </div>
    </div>
  );
};

export default CampusPulseIframe;
