import styled from "styled-components";
import Button from "./Button";
import Heading from "./Heading";

const StyledConfirmCancel = styled.div`
  width: 40rem;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.layout.gap};

  & p {
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: ${({ theme }) => theme.layout.gap};
    font-size: ${({ theme }) => theme.typography.p.fontSize};
    font-weight: ${({ theme }) => theme.typography.p.fontWeight};
    line-height: ${({ theme }) => theme.typography.p.lineHeight};
    font-family: ${({ theme }) => theme.fonts.body};
  }

  & div {
    display: flex;
    justify-content: flex-end;
    gap: ${({ theme }) => theme.layout.gap};
  }
`;

function ConfirmAction({
  actionName,
  resourceName,
  onConfirm,
  disabled,
  onCloseModel,
}) {
  function handleConfirmAndClose() {
    onConfirm?.();
    onCloseModel?.();
  }

  return (
    <StyledConfirmCancel>
      <Heading as="h3">
        Mark {resourceName} as {actionName}
      </Heading>
      <p>
        Are you sure you want to mark this {resourceName} as {actionName}? This
        action cannot be undone.
      </p>

      <div>
        <Button
          $variation="secondary"
          disabled={disabled}
          onClick={onCloseModel}
        >
          Cancel
        </Button>
        <Button
          $variation="primary"
          disabled={disabled}
          onClick={handleConfirmAndClose}
        >
          Mark as {actionName}
        </Button>
      </div>
    </StyledConfirmCancel>
  );
}

export default ConfirmAction;
