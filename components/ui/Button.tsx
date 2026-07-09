import Image from "next/image";

type ButtonProps = {
  cta: string;
};

const Button = ({ cta }: ButtonProps) => {
  return (
    <button className="form__cta-btn">
      <p className="form__cta-txt">{cta}</p>
      <Image
        src={"/icons/star-icon.svg"}
        alt=""
        width={30}
        height={31}
        className="star-icon"
      />
    </button>
  );
};
export default Button;
