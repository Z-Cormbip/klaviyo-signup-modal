import { animate } from "motion";
import { useEffect, useRef } from "react";
import Manicure from "../../public/illustrations/manicure.svg?react";

const ManicureVector = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const rightHand = svgRef.current?.querySelector(
      "#right-hand-motion",
    ) as SVGGElement | null;

    if (!rightHand) return;

    rightHand.style.transformBox = "fill-box";
    rightHand.style.transformOrigin = "right center";

    const controls = animate(
      rightHand,
      { x: [0, 3, 0], y: [0, -2, 0], rotate: [0, 3, 0] },
      {
        duration: 1.6,
        ease: "easeInOut",
        repeat: Infinity,
      },
    );

    return () => controls.stop();
  }, []);

  return (
    <Manicure
      ref={svgRef}
      className="size-40 lg:size-50 overflow-visible"
      style={{
        ["--hand-stroke-width" as string]: "1px",
        ["--hand-stroke-color" as string]: "#40545D",
        ["--nails-fill" as string]: "#FF2E72",
      }}
    />
  );
};

export default ManicureVector;
