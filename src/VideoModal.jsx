import React from "react";
import "./About.css";

const VideoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="video-popup-overlay" onClick={onClose}>
      <div className="video-popup-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button className="video-close-btn" onClick={onClose}>
          &times;
        </button>
        
        {/* Isme aapka exact full URL set kar diya hai embed format ke sath */}
        <div className="video-responsive-wrapper">
          <iframe
            src="https://www.youtube.com/embed/9vjrI7T8rys?autoplay=1&rel=0"
            title="Stwin Sparx - Watch Our Story"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

      </div>
    </div>
  );
};

export default VideoModal;