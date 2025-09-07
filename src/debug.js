
// Debug information to help troubleshoot deployment issues
console.log("Debug info loaded");
window.debugInfo = {
  environment: import.meta.env.MODE,
  baseUrl: import.meta.env.BASE_URL,
  buildTime: "2025-09-07T18:10:40.621Z",
  userAgent: navigator.userAgent,
  location: window.location.href,
  pathname: window.location.pathname
};

// Add debugging to window for runtime checks
window.addEventListener('DOMContentLoaded', () => {
  console.log("Current location:", window.location.href);
  console.log("Base path:", import.meta.env.BASE_URL);
  
  // Check if routing is working properly
  if (window.location.pathname !== '/' && 
      !window.location.pathname.includes('campus-pulse') && 
      !window.location.pathname.includes('study-hub')) {
    console.warn("Potentially problematic route detected:", window.location.pathname);
  }
});

// Export debug functions for use in app
export const getDebugInfo = () => window.debugInfo;
