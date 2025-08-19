import React from "react";
import { useIsChose } from "../context/IsChoseContext";
import { useYouChose } from "../context/YourChoice";

const Icon = ({
  clickable,
  icon,
  borderColor,
  mobileMenuIconPadding,
  desktopMenuIconPadding,
  mobileMenuIconBorderRadius,
  desktopMenuIconBorderRadius,
}) => {
  const { setIsChose } = useIsChose();
  const { setChose } = useYouChose();
  return (
    <div
      className={`animate-fade-in bg-white flex justify-center items-center ${mobileMenuIconPadding} ${desktopMenuIconPadding} rounded-[100%] cursor-pointer ${mobileMenuIconBorderRadius} ${desktopMenuIconBorderRadius} ${borderColor}`}
      onClick={() => {
        if (clickable) {
          setIsChose(true);
          setChose({
            image: icon,
            borderColor: borderColor,
          });
        }
      }}
    >
      <img src={icon} alt="icon" />
    </div>
  );
};

export default Icon;
