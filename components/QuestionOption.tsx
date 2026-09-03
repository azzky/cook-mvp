import { ReactNode } from "react";

type QuestionOptionProps = {
  type: "radio" | "checkbox";
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  children: ReactNode;
};

// Markup and colors follow components/Checkbox.tsx; only the shape differs —
// the design draws both single and multiple choice as circles.
export default function QuestionOption({
  type,
  name,
  value,
  checked,
  onChange,
  disabled = false,
  children,
}: QuestionOptionProps) {
  return (
    <label
      className={`flex items-start gap-2 text-sm leading-5 text-[#121E15] ${
        disabled ? "opacity-50" : ""
      }`}
    >
      <span className="relative flex size-4.5 shrink-0 items-center justify-center">
        <input
          type={type}
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-full border-[1.5px] border-[#E1EAE3] bg-white outline-none transition checked:border-[#19733A] disabled:cursor-not-allowed"
        />
        <span className="pointer-events-none relative size-2 rounded-full bg-[#19733A] opacity-0 transition peer-checked:opacity-100" />
      </span>
      <span className="text-start">{children}</span>
    </label>
  );
}
