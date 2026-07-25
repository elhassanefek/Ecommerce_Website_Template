export function calculateModalPosition(buttonRect) {
  if (!buttonRect) return null;

  return {
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
  };
}
