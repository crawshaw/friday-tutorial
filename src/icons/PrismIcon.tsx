import React from "react";
import { IconProps } from "../types";

const PrismIcon: React.FC<IconProps> = ({ color = "currentColor", ...props }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={color}
      {...props}
    >
      <path d="M3 17L12 4l9 13H3z" />
      <path d="M12 4v13" stroke={color} strokeWidth="1" fill="none" />
      <path d="M2 18h20" stroke={color} strokeWidth="2" strokeLinecap="round" strokeDasharray="1 3" fill="none" />
    </svg>
  );
};

export default PrismIcon;
