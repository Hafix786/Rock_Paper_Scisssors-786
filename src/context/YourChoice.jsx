import { createContext, useContext, useState } from "react";

const YouChoose = createContext();

export const YourChoice = ({ children }) => {
  const [chose, setChose] = useState({
    image: null,
    borderColor: null          
  });

  return (
    <YouChoose.Provider value={{ chose, setChose }}>
      {children}
    </YouChoose.Provider>
  );
};

export const useYouChose = () => useContext(YouChoose);
