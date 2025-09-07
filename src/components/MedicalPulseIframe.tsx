import React, { useEffect, useState } from 'react';

const MedicalPulseIframe: React.FC = () => {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  // Set page title when component mounts
  useEffect(() => {
    document.title = 'Medical Services - Campus Navigator';
    
    // Hide the main website header and footer when medical iframe is loaded
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');
    const chatbot = document.querySelector('[class*="chatbot"]');
    
    if (header) header.style.display = 'none';
    if (footer) footer.style.display = 'none';
    if (chatbot) (chatbot as HTMLElement).style.display = 'none';
    
    // Restore original title and layout when component unmounts
    return () => {
      document.title = 'Campus Navigator';
      if (header) header.style.display = '';
      if (footer) footer.style.display = '';
      if (chatbot) (chatbot as HTMLElement).style.display = '';
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full bg-black overflow-hidden z-50">
      {!iframeLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black">
          <div className="text-white text-xl">Loading Medical Services...</div>
        </div>
      )}
      <div className="w-full h-full overflow-hidden">
        <iframe 
          src="/campus-pulse/index.html?service=medical" 
          title="Medical Services" 
          className="w-full h-full border-0"
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-modals allow-top-navigation"
          onLoad={() => setIframeLoaded(true)}
          style={{ overflow: 'hidden' }}
        />
      </div>
    </div>
  );
};

export default MedicalPulseIframe;
