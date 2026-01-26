import styles from "./inputBox.module.css";
import { useRef } from "react";

type props = {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
};

const maxLines = 12;
const lineHeight = 16;

const TextInput = ({ value, onChange, onSend }: props) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  //Code to allow for the textArea to resize itself (up to 8 lines) when it overflows (odd concept to learn)
  const handleChange = (v: string) => {
    onChange(v);

    const el = textareaRef.current;
    if (!el) {
      return;
    }

    el.style.height = "auto";
    const maxHeight = lineHeight * maxLines;
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
  };


  
  return (
    <div className={styles.inputContainer}>
      <textarea
        ref={textareaRef}
        className={styles.textArea}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        rows={1}
        placeholder="Type a message…"
        onKeyDown={(e) => {if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          onSend();
        }}}
      />
      <button className={styles.sendButton} onClick={onSend}>
        Send
      </button>
    </div>
  );
};

export default TextInput;
