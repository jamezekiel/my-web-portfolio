import { useEffect, useState } from "react";

const TITLE_WORDS = [
  "FRONT-END_DEVELOPER",
  "REACT_&_NODE.JS",
  "TAILWINDCSS_ENGINEER",
  "SYSTEMS_&_GAME_DEV",
];

const GLYPHS = "@#$%&*+=-:/\\|<>[]01";

export function TypingText() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = TITLE_WORDS[wordIndex];
    const isFinishedTyping = !isDeleting && text === currentWord;
    const isFinishedDeleting = isDeleting && text === "";

    const delay = isFinishedTyping ? 1600 : isDeleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (isFinishedTyping) {
        setIsDeleting(true);
      } else if (isFinishedDeleting) {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % TITLE_WORDS.length);
      } else if (isDeleting) {
        setText(currentWord.substring(0, text.length - 1));
      } else {
        const nextLen = text.length + 1;
        const nextChar = currentWord[nextLen - 1];
        const randomGlyph =
          nextChar === "_"
            ? "_"
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

        // Flash an ASCII glyph before locking the real character
        setText(currentWord.substring(0, nextLen - 1) + randomGlyph);
        setTimeout(() => {
          setText(currentWord.substring(0, nextLen));
        }, 35);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex]);

  return <span className="font-mono tracking-wider">{text}</span>;
}
