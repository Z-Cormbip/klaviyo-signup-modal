import Image from "next/image";
import Button from "./ui/Button";
import Input from "./ui/Input";

type SignupModalProps = {
  data: {
    brand: string;
    headline: string;
    description: string;
    label: string;
    placeholder: string;
    cta: string;
    dismiss: string;
  };
};

const SignupModal = ({ data }: SignupModalProps) => {
  return (
    <div className="main-wrap">
      <div className="hero-wrap">
        <div className="hero__img-frame">
          <Image
            src={"/images/hero-img.png"}
            alt="hero image"
            width={500}
            height={574.71}
            className="object-cover"
          />
        </div>
        <div className="hero__banner-wrap">
          <Image
            src={"/logos/leminimacaron.svg"}
            alt="Le Mini Macaron logo"
            width={100}
            height={32}
          />
          <button className="banner__close-btn">
            <Image
              src={"/icons/close-icon.svg"}
              alt="close sign up modal"
              width={18}
              height={18}
            />
          </button>
        </div>
        <div className="label-wrap">
          <div className="label__icon">
            <Image
              src={"/icons/10pt-star.svg"}
              alt=""
              width={126}
              height={133.15}
            />
            <p className="label__txt">{data.label}</p>
          </div>
        </div>
      </div>
      <div className="form-wrap">
        <div className="form__header">
          <h1 className="form__headline">{data.headline}</h1>
          <h2 className="form__copy">{data.description}</h2>
        </div>
        <div className="form__input-wrap">
          <Input placeholder={data.placeholder} />
          <Button cta={data.cta} />
          <button className="form__dismiss-btn">
            <p className="form__dismiss-txt">{data.dismiss}</p>
          </button>
        </div>
      </div>
    </div>
  );
};
export default SignupModal;
