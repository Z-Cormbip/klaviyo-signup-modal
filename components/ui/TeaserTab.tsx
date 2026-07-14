import StarVector from "../animation/StarVector";

type TeaserTabProps = {
  onClick: () => void;
  label: string;
};

const TeaserTab = ({ onClick, label }: TeaserTabProps) => {
  return (
    <button
      type="button"
      className="teaser-tab cursor-pointer rounded-t-2xl overflow-hidden fixed bottom-0 left-1/2 -translate-x-1/2 btn-hover__transition hover:saturate-125 hover:brightness-115 lg:left-12 lg:translate-x-0"
      onClick={onClick}
    >
      <div className="teaser-tab__wrap py-2.5 bg-foreground w-46 lg:w-52">
        <p className="teaser-tab__text text-[#FEFAF4] font-semibold text-sm lg:text-base">
          {label}
        </p>
      </div>
      <StarVector className="absolute w-6.5 top-0 right-0 h-auto" />
    </button>
  );
};
export default TeaserTab;
