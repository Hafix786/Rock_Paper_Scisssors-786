import React from "react";
import paperIcon from "../assets/images/icon-paper.svg";
import scissorsIcon from "../assets/images/icon-scissors.svg";
import rockIcon from "../assets/images/icon-rock.svg";
import Icon from "./Icon";

const Menu = () => {
  return (
    <div
      className={`my-16 w-full max-w-[340px] md:max-w-[600px]  bg-[url('./assets/images/bg-triangle.svg')] bg-no-repeat bg-size-[50%_auto] bg-center md:bg-size-[65%_auto]`}
    >
      <div className="flex flex-col justify-between gap-12 md:gap-28">
        <div className={`mx-8 flex justify-between items-start`}>
          <Icon
            clickable={true}
            icon={paperIcon}
            borderColor={"paperBorder"}
            mobileMenuIconPadding={"mobileMenuIconPadding"}
            desktopMenuIconPadding={"desktopMenuIconPadding"}
            mobileMenuIconBorderRadius={"mobileMenuIconBorderRadius"}
            desktopMenuIconBorderRadius={"desktopMenuIconBorderRadius"}
            />
          <Icon
            clickable={true}
            icon={scissorsIcon}
            borderColor={"scissorsBorder"}
            mobileMenuIconPadding={"mobileMenuIconPadding"}
            desktopMenuIconPadding={"desktopMenuIconPadding"}
            mobileMenuIconBorderRadius={"mobileMenuIconBorderRadius"}
            desktopMenuIconBorderRadius={"desktopMenuIconBorderRadius"}
            />
        </div>
        <div className="flex justify-center">
          <Icon
            clickable={true}
            icon={rockIcon}
            borderColor={"rockBorder"}
            mobileMenuIconPadding={"mobileMenuIconPadding"}
            desktopMenuIconPadding={"desktopMenuIconPadding"}
            mobileMenuIconBorderRadius={"mobileMenuIconBorderRadius"}
            desktopMenuIconBorderRadius={"desktopMenuIconBorderRadius"}
          />
        </div>
      </div>
    </div>
  );
};

export default Menu;
