import { useCallback, useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';

/** Web Speech API voice search; degrades to a toast where the browser has no recognizer. */
export function useVoiceSearch(onResult) {
  const { toast } = useApp();
  const [listening, setListening] = useState(false);
  const rec = useRef(null);
  const cb = useRef(onResult);
  cb.current = onResult;

  useEffect(() => () => rec.current?.abort?.(), []);

  const toggleVoice = useCallback(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      toast({ title: 'Voice search unavailable', body: 'This browser has no speech recognition. Try Chrome or Edge.', tone: 'info' });
      return;
    }
    if (listening) { rec.current?.stop(); return; }
    const r = new SR();
    r.lang = 'en-US';
    r.interimResults = false;
    r.onstart = () => setListening(true);
    r.onend = () => setListening(false);
    r.onerror = (e) => {
      setListening(false);
      if (e.error === 'not-allowed') toast({ title: 'Microphone blocked', body: 'Allow microphone access to use voice search.', tone: 'error' });
    };
    r.onresult = (e) => cb.current(e.results[0][0].transcript);
    rec.current = r;
    r.start();
  }, [listening, toast]);

  return { listening, toggleVoice };
}
