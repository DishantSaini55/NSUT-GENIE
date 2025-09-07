import React, { useEffect } from 'react';

const StudyHubIframe: React.FC = () => {
  // Set page title when component mounts
  useEffect(() => {
    document.title = 'Study Hub - Campus Navigator';
    
    // Restore original title when component unmounts
    return () => {
      document.title = 'Campus Navigator';
    };
  }, []);

  return (
    <div className="w-full h-screen flex flex-col">
      <div className="flex-1 w-full">
        <iframe 
          src="/study-hub/index.html" 
          title="Study Hub" 
          className="w-full h-full border-0"
          sandbox="allow-same-origin allow-scripts allow-forms"
        />
      </div>
    </div>
  );
};

export default StudyHubIframe;
