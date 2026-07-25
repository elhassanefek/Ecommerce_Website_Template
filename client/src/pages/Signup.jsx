import { useState } from "react";
import { useSignup } from "../features/auth/hooks/useSignup";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { continueAsGuest } from "../features/auth/authSlice";
import { NavLink, ResponsiveNavBar } from "../ui/NavBar";

const Wrapper = styled.div`
  max-width: 420px;
  margin: 2rem auto;
  padding: 2rem;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

const Label = styled.label`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

const Input = styled.input`
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  background: ${({ theme }) => theme.cards.default.backgroundColor};
  color: ${({ theme }) => theme.colors.text};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 4px ${({ theme }) => theme.colors.primary}33;
  }
`;

const SubmitBtn = styled.button`
  margin-top: 0.5rem;
  padding: 0.85rem;
  border: none;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.secondary};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ErrorMsg = styled.p`
  color: red;
  font-size: 0.9rem;
  text-align: center;
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 1rem 0;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.5;
  font-size: 0.85rem;

  &::before,
  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: #ddd;
  }
`;

const GuestBtn = styled.button`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: ${({ theme }) => theme.cards.default.backgroundColor};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    opacity: 0.85;
  }
`;

const StyledLink = styled.p`
  text-align: center;
  margin-top: 1rem;
  color: ${({ theme }) => theme.colors.text};

  a {
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
  }
`;

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [localError, setLocalError] = useState("");
  const { signup, isSigningUp } = useSignup();
  const { error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setLocalError("");
    if (!name || !email || !password || !passwordConfirm) return;
    if (password !== passwordConfirm) {
      setLocalError("Passwords do not match.");
      return;
    }
    signup({ name, email, password, passwordConfirm });
  }

  function handleGuest() {
    dispatch(continueAsGuest());
    navigate("/");
  }

  return (
    <>
      <ResponsiveNavBar>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/signup">Sign Up</NavLink>
      </ResponsiveNavBar>

      <Wrapper>
        <Title>Create Account</Title>
        {(localError || error) && (
          <ErrorMsg>{localError || error}</ErrorMsg>
        )}
        <Form onSubmit={handleSubmit}>
          <Field>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </Field>
          <Field>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Field>
          <Field>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />
          </Field>
          <Field>
            <Label htmlFor="passwordConfirm">Confirm Password</Label>
            <Input
              id="passwordConfirm"
              type="password"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              required
              minLength={8}
            />
          </Field>
          <SubmitBtn type="submit" disabled={isSigningUp}>
            {isSigningUp ? "Creating account..." : "Sign Up"}
          </SubmitBtn>
        </Form>
        <Divider>or</Divider>
        <GuestBtn onClick={handleGuest}>Continue as Guest</GuestBtn>
        <StyledLink>
          Already have an account? <Link to="/login">Login</Link>
        </StyledLink>
      </Wrapper>
    </>
  );
}

export default Signup;
