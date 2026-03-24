import {
  cloneElement,
  createContext,
  useContext,
  useState,
  useRef,
} from "react";
import styled, { css } from "styled-components";
import { useOutsideClick } from "../hooks/useOutsideClick";
import { createPortal } from "react-dom";
import { HiXMark } from "react-icons/hi2";
import { calculateModalPosition } from "../utils/helpers";

const StyledModel = styled.div`
  position: fixed;
  background-color: ${({ theme }) => theme.cards.default.backgroundColor};
  border-radius: ${({ theme }) => theme.settings.borderRadius};
  box-shadow: ${({ theme }) =>
    theme.settings.shadow ? "0 6px 20px rgba(0,0,0,0.15)" : "none"};
  padding: 3.2rem 4rem;
  transition: all 0.5s;
  z-index: 1001;

  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  ${(props) =>
    props.$variant === "filter" &&
    css`
      width: 320px;
      padding: 2rem;
      border-radius: ${({ theme }) => theme.settings.borderRadius};
      box-shadow: ${({ theme }) =>
        theme.settings.shadow ? "0 4px 10px rgba(0,0,0,0.1)" : "none"};
      top: ${props.$position?.top || "10%"};
      left: ${props.$position?.left || "auto"};
      right: ${props.$position?.right || "10%"};
      transform: ${props.$position?.transform || "none"};
    `}
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.3); /* semi-transparent backdrop */
  backdrop-filter: blur(4px);
  z-index: 1000;
  transition: all 0.5s;

  ${(props) =>
    props.$variant === "filter" &&
    css`
      background-color: transparent;
      backdrop-filter: none;
      pointer-events: auto;
    `}
`;

const Button = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: ${({ theme }) => theme.settings.borderRadius};
  transform: translateX(0.8rem);
  transition: all 0.2s;
  position: absolute;
  top: 1.2rem;
  right: 1.9rem;

  &:hover {
    background-color: ${({ theme }) => theme.cards.highlighted.backgroundColor};
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: ${({ theme }) => theme.colors.text};
  }
`;

const ModelContext = createContext();

function Model({ children }) {
  const [openName, setOpenName] = useState("");
  const [buttonPosition, setButtonPosition] = useState(null);

  const close = () => {
    setOpenName("");
    setButtonPosition(null);
  };

  const open = (windowName, buttonElement) => {
    setOpenName(windowName);

    if (buttonElement) {
      const rect = buttonElement.getBoundingClientRect();
      const position = calculateModalPosition(rect);
      setButtonPosition(position);
    }
  };

  return (
    <ModelContext.Provider
      value={{
        openName,
        close,
        open,
        buttonPosition,
      }}
    >
      {children}
    </ModelContext.Provider>
  );
}

function Open({ children, opens: openWindowName }) {
  const { open } = useContext(ModelContext);
  const buttonRef = useRef(null);

  const handleClick = (e) => {
    e?.preventDefault();
    const buttonElement = buttonRef.current || e?.currentTarget;
    open(openWindowName, buttonElement);
  };

  return cloneElement(children, {
    ref: buttonRef,
    onClick: handleClick,
  });
}

function Window({ children, name, variant }) {
  const { openName, close, buttonPosition } = useContext(ModelContext);
  const ref = useOutsideClick(close);

  if (name !== openName) return null;

  return createPortal(
    <Overlay $variant={variant}>
      <StyledModel ref={ref} $variant={variant} $position={buttonPosition}>
        <Button onClick={close}>
          <HiXMark />
        </Button>
        <div>{cloneElement(children, { onCloseModel: close })}</div>
      </StyledModel>
    </Overlay>,
    document.body
  );
}

Model.Open = Open;
Model.Window = Window;

export default Model;
