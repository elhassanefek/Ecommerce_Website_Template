import { useRef } from "react";
import styled from "styled-components";

const StyledSearchBar = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 400px;
  background-color: ${({ theme }) => theme.cards.default.backgroundColor};
  border-radius: ${({ theme }) => theme.settings.borderRadius};
  padding: 0.5rem 1rem;
  box-shadow: ${({ theme }) =>
    theme.settings.shadow ? "0 2px 6px rgba(0,0,0,0.05)" : "none"};
  transition: box-shadow 0.2s ease;
  margin-right: 1rem;
  &:focus-within {
    box-shadow: ${({ theme }) =>
      theme.settings.shadow ? "0 2px 10px rgba(0,0,0,0.15)" : "none"};
  }
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  background: transparent;
  font-size: ${({ theme }) => theme.typography.p.fontSize};
  font-family: ${({ theme }) => theme.fonts.body};
  color: ${({ theme }) => theme.colors.text};
  outline: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.text};
    opacity: 0.5; /* simulate muted grey placeholder */
  }

  &:focus {
    outline: none;
    box-shadow: none;
  }
`;

function Search({ query, setQuery }) {
  const inputEl = useRef(null);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      inputEl.current.blur();
    }
  };

  return (
    <StyledSearchBar>
      <SearchInput
        type="text"
        placeholder={`search products...`}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        ref={inputEl}
        onKeyDown={handleKeyDown}
      />
    </StyledSearchBar>
  );
}

export default Search;
