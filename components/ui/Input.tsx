import { useState, type SubmitEvent } from "react";
import Button from "./Button";
import { AlertCircle } from "lucide-react";

type InputProps = {
  placeholder: string;
  cta: string;
  onSubmit?: (value: string, isValid: boolean) => void;
};

const Input = ({ placeholder, cta, onSubmit }: InputProps) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value.trim()) {
      return "Please enter your email";
    }

    if (!emailRegex.test(value)) {
      return "Please enter a valid email";
    }

    return "";
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationError = validateEmail(email);
    const isValid = !validationError;
    setHasSubmitted(true);
    setError(validationError);

    onSubmit?.(email, isValid);
  };

  return (
    <form
      noValidate
      className="form__form-comp flex flex-col items-center gap-2"
      onSubmit={handleSubmit}
    >
      <input
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (hasSubmitted) {
            setError("");
          }
        }}
        placeholder={placeholder}
        className={`form__input w-full py-2.5 px-4 rounded-full bg-[#f5f1ef] border ${hasSubmitted && error ? "border-red-500" : "border-text/50"}`}
      />
      {hasSubmitted && error ? (
        <span className="flex items-center gap-1">
          <AlertCircle className="size-5 stroke-red-500" />
          <p className="form__error text-red-500 text-sm">{error}</p>
        </span>
      ) : null}
      <Button cta={cta} type="submit" />
    </form>
  );
};

export default Input;
