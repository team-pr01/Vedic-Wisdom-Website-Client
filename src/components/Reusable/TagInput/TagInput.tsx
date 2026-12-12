/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, type KeyboardEvent } from "react";
import { FaTimes } from "react-icons/fa";

interface TagInputProps {
  label: string;
  placeholder: string;
  tags: string[];
  setTags: (tags: string[]) => void;
  error?: any;
  isRequired?: boolean;
}

const TagInput = ({
  label,
  placeholder,
  tags,
  setTags,
  error,
  isRequired = true,
}: TagInputProps) => {
  const [inputValue, setInputValue] = useState("");

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag();
    }
  };

  const addTag = () => {
    const trimmedValue = inputValue.trim();
    if (trimmedValue && !tags.includes(trimmedValue)) {
      setTags([...tags, trimmedValue]);
      setInputValue("");
    }
  };

  const removeTag = (indexToRemove: number) => {
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-neutral-10 text-sm font-medium">
        {label} {isRequired && <span className="text-red-500">*</span>}
      </label>
      
      <div className={`flex flex-wrap gap-2 px-4 py-[14px] rounded-lg bg-white border rounded-lg transition-colors ${
        error ? "border-red-500" : "border-neutral-55 focus-within:border-primary-10"
      }`}>
        {tags.map((tag, index) => (
          <span
            key={index}
            className="flex items-center gap-1.5 px-3 py-1 bg-primary-10/10 text-primary-10 text-sm rounded-md"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(index)}
              className="hover:text-red-500 transition-colors"
            >
              <FaTimes size={10} />
            </button>
          </span>
        ))}
        
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={addTag} // Add tag if user clicks outside
          placeholder={tags.length === 0 ? placeholder : ""}
          className="flex-1 min-w-30 outline-none bg-transparent text-sm text-neutral-90"
        />
      </div>
      <p className="text-xs text-neutral-40">Press Enter or comma (,) to add</p>
      {error && <span className="text-red-500 text-sm">{error.message}</span>}
    </div>
  );
};

export default TagInput;