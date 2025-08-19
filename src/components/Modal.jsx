import { createPortal } from "react-dom";
import rules from '../assets/images/image-rules.svg'
import closeIcon from '../assets/images/icon-close.svg'
import useIsDesktop from "../hook/useIsDesktop";

export default function Modal({ isOpen, setIsOpen }) {
  const isDesktop = useIsDesktop()
  const removePopup = () => {
    setIsOpen(false)
  }
  return createPortal(
    <div
      className={`z-20 fixed flex justify-center md:items-center w-full inset-0 bg-black/40 ${
        isOpen || "hidden"
      } `}
    >
      {isOpen && (
        <div className="bg-white p-8 grow md:grow-0 md:rounded-2xl animate-popup">
          <div className="flex md:justify-between justify-center items-center mb-8">
            <div className="text-2xl font-bold">RULES</div>
            {(isDesktop && <div className="cursor-pointer"
            onClick={removePopup}
            ><img src={closeIcon} alt="icon-close" /></div>)}
            
          </div>
          <div className="flex justify-center my-24 md:my-8">
            <img className="w-full max-w-[300px]" src={rules} alt="" />
          </div>
          {(!isDesktop && <div className="flex justify-center cursor-pointer"
          onClick={removePopup}
          ><img src={closeIcon} alt="icon-close" /></div>)}
        </div>
      )}
    </div>,
    document.querySelector("#portal")
  );
}
