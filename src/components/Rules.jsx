import React, { useState } from "react";
import Modal from "./Modal";

const Rules = ({ setIsOpen }) => {
  return (
    <div className="md:self-end z-10 animate-fade-in">
      <button className="text-white cursor-pointer text-xl my-12 px-8 py-1 border-2 rounded-xl mx-4"
       onClick={() => {
        setIsOpen(true)
       }}
      >
        RULES
      </button>
    </div>
  );
};

export default Rules;
