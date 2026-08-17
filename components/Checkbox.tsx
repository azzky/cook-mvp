import { ReactNode } from "react";

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  error?: string;
};

export default function Checkbox({ checked, onChange, children, error }: CheckboxProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="flex items-start gap-2 text-sm leading-5 text-[#586A5E]">
        <span className="relative mt-0.5 flex size-4.5 shrink-0 items-center justify-center">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-sm border-[1.5px] bg-white outline-none transition checked:border-[#19733A] checked:bg-[#19733A]"
            style={{ borderColor: error ? "#C0392B" : "#E1EAE3" }}
          />
          <svg
            className="pointer-events-none relative size-3 text-white opacity-0 peer-checked:opacity-100"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path
              d="M2.5 6.25L4.75 8.5L9.5 3.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="text-start">{children}</span>
      </label>
      {error && <p className="px-1 text-xs text-[#C0392B]">{error}</p>}
    </div>
  );
}
