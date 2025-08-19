import React, { useState } from "react";

import Header from "./Header";
import Menu from "./Menu";
import Rules from "./Rules";
import Modal from "./Modal";
import { useIsChose } from "../context/IsChoseContext";
import Result from "./Result";
import { YourChoice } from "../context/YourChoice";

const MainContent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isChose } = useIsChose();
  const [score, setScore] = useState(0)
  return (
    <section className="overflow-hidden flex justify-center flex-col items-center max-w-[1260px] mx-auto">
      <Header score={score}/>
      <YourChoice>{isChose ? <Result setScore={setScore} /> : <Menu />}</YourChoice>
      <Modal isOpen={isOpen} setIsOpen={setIsOpen} />
      <Rules setIsOpen={setIsOpen} />
    </section>
  );
};

export default MainContent;
