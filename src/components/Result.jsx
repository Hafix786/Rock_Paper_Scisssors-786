import React, { useDebugValue, useEffect, useMemo, useState } from "react";
import Icon from "./Icon";
import { useYouChose } from "../context/YourChoice";
import paperIcon from "../assets/images/icon-paper.svg";
import scissorsIcon from "../assets/images/icon-scissors.svg";
import rockIcon from "../assets/images/icon-rock.svg";
import { useIsChose } from "../context/IsChoseContext";
import useIsDesktop from "../hook/useIsDesktop";
import GameStatus from "./GameStatus";

const Result = ({ setScore, score }) => {
  const { chose } = useYouChose();
  const { setIsChose } = useIsChose();
  const { image, borderColor } = chose;
  const [shimmer, setShimmer] = useState(true);
  const [housePick, setHousePick] = useState({
    picked: null,
    image: null,
    borderColor: null,
  });
  const [result, setResult] = useState("");
  const isDesktop = useIsDesktop();
  const [game, setGame] = useState({
    win: false,
    lose: false,
  });
  const youPicked = useMemo(() => {
    if (borderColor === "scissorsBorder") return "scissors";
    if (borderColor === "paperBorder") return "paper";
    return "rock";
  }, [borderColor]);

  useEffect(() => {
    // random choice for house
    let num = Math.floor(Math.random() * 3);
    let choice;

    if (num === 0) {
      choice = {
        picked: "paper",
        image: paperIcon,
        borderColor: "paperBorder",
      };
    } else if (num === 1) {
      choice = {
        picked: "scissors",
        image: scissorsIcon,
        borderColor: "scissorsBorder",
      };
    } else {
      choice = { picked: "rock", image: rockIcon, borderColor: "rockBorder" };
    }

    setHousePick(choice);

    // shimmer off after 1s
    const timer = setTimeout(() => setShimmer(false), 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!shimmer && housePick.picked) {
      if (youPicked === "paper" && housePick.picked === "rock") {
        setScore((prev) => prev + 1);
        setResult("YOU WIN");
        setGame({
          win: true,
          lose: false,
        });
      } else if (youPicked === "rock" && housePick.picked === "scissors") {
        setScore((prev) => prev + 1);
        setResult("YOU WIN");
        setGame({
          win: true,
          lose: false,
        });
      } else if (youPicked === "scissors" && housePick.picked === "paper") {
        setScore((prev) => prev + 1);
        setResult("YOU WIN");
        setGame({
          win: true,
          lose: false,
        });
      } else if (youPicked === "paper" && housePick.picked === "scissors") {
        setScore((prev) => prev - 1);
        setResult("YOU LOSE");
        setGame({
          win: false,
          lose: true,
        });
      } else if (youPicked === "scissors" && housePick.picked === "rock") {
        setScore((prev) => prev - 1);
        setResult("YOU LOSE");
        setGame({
          win: false,
          lose: true,
        });
      } else if (youPicked === "rock" && housePick.picked === "paper") {
        setScore((prev) => prev - 1);
        setResult("YOU LOSE");
        setGame({
          win: false,
          lose: true,
        });
      } else {
        setResult("DRAW");
      }
    }
  }, [shimmer, housePick.picked, youPicked, setScore]);
  const handlePlayAgain = () => {
    setShimmer(true);
    setHousePick({ picked: null, image: null, borderColor: null });
    setResult("");
    setIsChose(false);
    setGame({
      win: false,
      lose: false,
    });
    // Optionally reset the context or navigate to the selection screen
  };
  return (
    <div
      className={`flex flex-col items-center justify-center w-full max-w-[300px] md:max-w-[700px] ${
        shimmer && "mb-28"
      } my-12`}
    >
      <div className="w-full">
        <div className="flex justify-between items-end md:items-start">
          <div className="flex flex-col gap-4 md:gap-10 items-center">
            <div className="text-white text-sm order-1 md:order-0 md:text-xl">
              YOU PICKED
            </div>
            <div className="relative flex justify-center items-center">
              <div className="z-10">
                <Icon
                  icon={image}
                  borderColor={borderColor}
                  mobileMenuIconPadding={"mobileMenuIconPadding"}
                  desktopMenuIconPadding={"desktopMenuIconPadding"}
                  mobileMenuIconBorderRadius={"mobileMenuIconBorderRadius"}
                  desktopMenuIconBorderRadius={"desktopMenuIconBorderRadius"}
                />
              </div>
              {!shimmer && game.win && (
                <>
                  <div className="absolute bg-white/5 rounded-full p-18 md:p-36 animate-fade-in"></div>
                  <div className="absolute bg-white/5 rounded-full p-24  md:p-49 animate-fade-in"></div>
                  <div className="absolute bg-white/5 rounded-full p-32  md:p-64 animate-fade-in"></div>
                </>
              )}
            </div>
          </div>
          {!shimmer && isDesktop && (
            <GameStatus result={result} handlePlayAgain={handlePlayAgain} />
          )}
          <div className="flex flex-col gap-4 md:gap-10 items-center">
            <div className="text-white text-sm order-1 md:order-0 md:text-xl">
              THE HOUSE PICKED
            </div>
            {shimmer ? (
              <div className="bg-[rgb(26,41,70)] p-[57px] rounded-full md:p-20"></div>
            ) : (
              <div className="relative flex justify-center items-center">
                <div className="z-10">
                  <Icon
                    icon={housePick.image}
                    borderColor={housePick.borderColor}
                    mobileMenuIconPadding={"mobileMenuIconPadding"}
                    desktopMenuIconPadding={"desktopMenuIconPadding"}
                    mobileMenuIconBorderRadius={"mobileMenuIconBorderRadius"}
                    desktopMenuIconBorderRadius={"desktopMenuIconBorderRadius"}
                  />
                </div>
                {!shimmer && game.lose && (
                  <>
                    <div className="absolute bg-white/5 rounded-full p-18 md:p-36 animate-fade-in"></div>
                    <div className="absolute bg-white/5 rounded-full p-24  md:p-49 animate-fade-in"></div>
                    <div className="absolute bg-white/5 rounded-full p-32  md:p-64 animate-fade-in"></div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      {!shimmer && !isDesktop && (
        <GameStatus result={result} handlePlayAgain={handlePlayAgain} />
      )}
    </div>
  );
};

export default Result;
