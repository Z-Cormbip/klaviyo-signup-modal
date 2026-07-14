declare module "*.svg" {
  import type { ComponentType, SVGProps } from "react";

  const SVGComponent: ComponentType<SVGProps<SVGSVGElement>>;
  export const ReactComponent: ComponentType<SVGProps<SVGSVGElement>>;
  export default SVGComponent;
}

declare module "*.svg?react" {
  import type { ComponentType, SVGProps } from "react";

  const ReactComponent: ComponentType<SVGProps<SVGSVGElement>>;
  export default ReactComponent;
}
