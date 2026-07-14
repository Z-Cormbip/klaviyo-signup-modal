import { useEffect, useRef } from "react";
import StarIcon from "../../public/icons/star-icon.svg?react";
import { animate } from "motion";

type StarVectorProps = {
  className?: string;
};

const StarVector = ({ className }: StarVectorProps) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const starIcon = svgRef.current;
    if (!starIcon) return;

    const twinkle = () => {
      const controls = animate(
        starIcon,
        { scale: [1, 1.12, 1], opacity: [1, 0.78, 1] },
        {
          duration: 0.55,
          ease: "easeInOut",
        },
      );

      return controls;
    };

    let activeControls = twinkle();
    const interval = window.setInterval(() => {
      activeControls.stop();
      activeControls = twinkle();
    }, 4200);

    return () => {
      window.clearInterval(interval);
      activeControls.stop();
    };
  }, []);

  return (
    <StarIcon
      ref={svgRef}
      className={`star-icon ${className}`}
      style={{
        transformBox: "fill-box",
        transformOrigin: "50% 50%",
      }}
    />
  );
};
export default StarVector;
