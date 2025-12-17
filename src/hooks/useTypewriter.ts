import { useState, useEffect } from 'react';

export const useTypewriter = (text: string, speed: number = 30, start: boolean = true) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (!start) {
      setDisplayedText('');
      setIsCompleted(false);
      return;
    }

    let i = 0;
    setDisplayedText('');
    setIsCompleted(false);

    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        setIsCompleted(true);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, start]);

  return { displayedText, isCompleted };
};
