 "use client";
 import { useState, useEffect } from "react";

interface QuestionareButtonProps {
  label: string;
  className?: string;
  processedLabel: string;
}

export default function QuestionareButton({
  label,
  className,
  processedLabel,
}: QuestionareButtonProps) {
    const [isProcessed, setIsProcessed] = useState(false);

    useEffect(() => {
      // Here you can handle side effects when the button is processed, e.g., closing the modal or triggering analytics.
    }, [isProcessed]);

  return  isProcessed ? (
    <button type="submit" className={className}>
      {processedLabel}
    </button>
  ) : (
    <button type="button" className={className} onClick={() => {
      
    //   here we show the modal of the questionnaire before processing the button click
      // setIsProcessed(true)
      // 
      console.log("Button clicked");
    }}>
      {label}
    </button>
  );
}