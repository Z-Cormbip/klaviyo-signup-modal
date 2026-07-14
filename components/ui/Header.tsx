import Leminimacaron from "../../public/logos/leminimacaron.svg?react";
import Image from "next/image";

type HeaderProps = {
  onClick: () => void;
  label: string;
};

const Header = ({ onClick, label }: HeaderProps) => {
  return (
    <div className="hero-wrap lg:order-2">
      <div className="hero__img-frame">
        <Image
          src={"/images/hero-img.png"}
          alt="hero image"
          width={500}
          height={574.71}
          className="object-cover"
          loading="eager"
        />
      </div>
      <div className="hero__banner-wrap">
        <Leminimacaron className="w-25 h-auto fill-[#FEFAF4]" />
        <button type="button" onClick={onClick} className="banner__close-btn">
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
            className="w-full h-auto"
          />
          <p className="label__txt">{label}</p>
        </div>
      </div>
    </div>
  );
};
export default Header;
