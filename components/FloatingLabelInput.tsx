import { InputHTMLAttributes, ReactNode, useId } from "react";

type FloatingLabelInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "placeholder"> & {
  label: string;
  error?: string;
  rightElement?: ReactNode;
};

export default function FloatingLabelInput({
  label,
  error,
  rightElement,
  id,
  className,
  ...props
}: FloatingLabelInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-1">
      <div className="relative">
        <input
          id={inputId}
          placeholder=" "
          {...props}
          className={`peer h-14 w-full rounded-xl border bg-white px-3.5 pt-4 text-sm text-[#121E15] outline-none transition placeholder:text-transparent ${
            rightElement ? "pr-12" : ""
          } ${
            error
              ? "border-[#C0392B] focus:border-[#C0392B]"
              : "border-[#E1EAE3] focus:border-[#19733A]"
          } ${className ?? ""}`}
        />
        <label
          htmlFor={inputId}
          className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm transition-all peer-focus:top-4 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-not-placeholder-shown:top-4 peer-not-placeholder-shown:-translate-y-1/2 peer-not-placeholder-shown:text-xs ${
            error
              ? "text-[#C0392B]"
              : "text-[#97A39B] peer-focus:text-[#19733A]"
          }`}
        >
          {label}
        </label>
        {rightElement && (
          <div className="absolute top-1/2 right-3 -translate-y-1/2">{rightElement}</div>
        )}
      </div>
      {error && <p className="px-1 text-xs text-[#C0392B]">{error}</p>}
    </div>
  );
}
