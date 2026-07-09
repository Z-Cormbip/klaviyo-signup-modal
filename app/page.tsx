import SignupModal from "@/components/SignupModal";
import { signupData } from "@/data/signup";

export default function page() {
  return (
    <div className="body-wrap">
      <SignupModal data={signupData} />
    </div>
  );
}
