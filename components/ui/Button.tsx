import type { MouseEventHandler } from "react";
import StarVector from "../animation/StarVector";

type ButtonProps = {
  cta: string;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

const Button = ({ cta, type = "button", onClick }: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="form__cta-btn btn-hover__transition"
    >
      <StarVector className="size-7.5" />
      <p className="form__cta-txt">{cta}</p>
    </button>
  );
};
export default Button;
