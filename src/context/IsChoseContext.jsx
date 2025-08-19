import { createContext, useContext, useState } from "react";

const IsChoseContext = createContext();

export const IsChoseProvider = ({ children }) => {
  const [isChose, setIsChose] = useState(false);

  return (
    <IsChoseContext.Provider value={{ isChose, setIsChose }}>
      {children}
    </IsChoseContext.Provider>
  );
};

export const useIsChose = () => useContext(IsChoseContext);
