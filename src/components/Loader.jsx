import { useEffect } from "react";
import "../styles/loader.css";

export default function Loader({ setLoading }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000); // Loader stays for 4 seconds
    return () => clearTimeout(timer);
  }, [setLoading]);

  return (
    <div className="loader-container">
      <div className="gradient-background">
        <div className="gradient-sphere sphere-1"></div>
        <div className="gradient-sphere sphere-2"></div>
        <div className="gradient-sphere sphere-3"></div>
        <div className="glow"></div>
        <div className="noise-overlay"></div>
      </div>
      <div className="content-container">
        <h1>HackMate</h1>
        <p>Connecting hackers, building innovation.</p>
      </div>
    </div>
  );
}
