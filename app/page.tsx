import SignupModal from "@/components/SignupModal";
import { signupData } from "@/data/signup";
import Image from "next/image";

export default function page() {
  return (
    <div>
      <Image
        src={"/images/hero-img.png"}
        fill
        alt=""
        className="object-cover w-auto"
      />
      <SignupModal data={signupData} />
    </div>
  );
}
