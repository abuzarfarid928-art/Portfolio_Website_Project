import { useEffect, useState } from "react";

export function useTypewriter(words: string[], typingSpeed: number = 120, pauseDelay: number = 2000) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullWord = words[currentWordIndex];

      if (isDeleting) {
        setCurrentText(fullWord.substring(0, currentText.length - 1));
      } else {
        setCurrentText(fullWord.substring(0, currentText.length + 1));
      }

      if (!isDeleting && currentText === fullWord) {
        setTimeout(() => setIsDeleting(true), pauseDelay);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    }, isDeleting ? typingSpeed / 2 : typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, pauseDelay]);

  return currentText;
}
