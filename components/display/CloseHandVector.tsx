import CloseHand from "../../public/illustrations/close-hand.svg?react";

type CloseHandItem = {
  id: string;
  position?: string;
  rotate?: string;
  nailsFill?: string;
  strokeColor?: string;
  className?: string;
};

type CloseHandVectorProps = {
  className?: string;
  hands?: CloseHandItem[];
};

export const CloseHandVector = ({
  className,
  hands = [
    {
      id: "default",
      position: "bottom-0 left-0",
      rotate: "rotate-25",
      nailsFill: "#FF6192",
      strokeColor: "#40545D",
    },
  ],
}: CloseHandVectorProps) => {
  return (
    <div
      className={`absolute size-full left-1/2 -translate-x-1/2 top-0 opacity-80 pointer-events-none hidden lg:block ${className}`}
    >
      {hands.map(
        ({
          id,
          position,
          rotate,
          nailsFill,
          strokeColor,
          className: itemClassName,
        }) => (
          <CloseHand
            key={id}
            className={`fixed w-16 h-auto ${position ?? "bottom-0 left-0"} ${rotate ?? "rotate-25"} ${itemClassName ?? ""}`}
            style={{
              ["--hand-stroke-width" as string]: "1px",
              ["--hand-stroke-color" as string]: strokeColor ?? "#40545D",
              ["--nails-fill" as string]: nailsFill ?? "#FF6192",
            }}
          />
        ),
      )}
    </div>
  );
};

export const CloseHandVectorArray = () => (
  <CloseHandVector
    hands={[
      {
        id: "one",
        position: "top-0 left-0",
        rotate: "-rotate-205",
        nailsFill: "#FF6192",
      },
      {
        id: "two",
        position: "right-0 top-0",
        rotate: "rotate-205",
        nailsFill: "#CB9EED",
      },
      {
        id: "three",
        position: "right-0 bottom-0",
        rotate: "-rotate-25",
        nailsFill: "#7499CD",
      },
      {
        id: "four",
        position: "bottom-0 left-0",
        rotate: "rotate-25",
        nailsFill: "#FC993D",
      },
    ]}
  />
);
