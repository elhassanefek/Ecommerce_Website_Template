import styled from "styled-components";

const Hero = styled.section`
  display: ${({ theme }) => (theme.sections.hero.show ? "block" : "none")};
  height: ${({ theme }) => theme.sections.hero.height};
  background-image: url(${({ theme }) => theme.sections.hero.backgroundImage});
  background-size: cover;
  background-position: center;
  border-radius: ${({ theme }) => theme.settings.borderRadius};
  margin-bottom: ${({ theme }) => theme.layout.gap};
`;

export default Hero;
