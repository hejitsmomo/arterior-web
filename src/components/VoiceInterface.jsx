import React, { useState } from 'react';
import { Mic, MicOff, Activity } from 'lucide-react';

const VoiceInterface = ({ founderName, isActive }) => {
  const [isListening, setIsListening] = useState(false);
  const [status, setStatus] = useState("Bereit zur Verbindung...");

  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setStatus(`Verbindung zu ${founderName || "Agent"} wird aufgebaut...`);
    } else {
      setStatus("Verbindung getrennt.");
    }
  };

  if (!isActive) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#E3E0D6] border-t border-black text-black p-6 z-50 flex justify-between items-center transform transition-transform duration-500 ease-in-out shadow-2xl">
      <div>
        <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tighter">Talking to {founderName}</h3>
        <div className="flex items-center gap-2 mt-1">
            {isListening && <Activity size={16} className="animate-pulse text-red-500"/>}
            <p className="font-mono text-xs opacity-60 uppercase">{status}</p>
        </div>
      </div>
      
      <button 
        onClick={toggleListening}
        className={`w-14 h-14 flex items-center justify-center border border-black rounded-full transition-all ${isListening ? 'bg-black text-[#E3E0D6]' : 'hover:bg-black hover:text-[#E3E0D6]'}`}
      >
        {isListening ? <MicOff size={24} /> : <Mic size={24} />}
      </button>
    </div>
  );
};

export default VoiceInterface;