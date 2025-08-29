import styled from "styled-components";
import Container from "./Container";

const Foot = styled.footer`
  padding: 1rem 0;
  border-top: 1px solid #ddd;
  margin-top: 2rem;
`;

const Links = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;

  a {
    text-decoration: none;
    color: #007bff;
  }
`;

const Social = styled.div`
  display: flex;
  gap: 1rem;

  i {
    font-size: 1.2rem;
    color: #333;
  }
`;

const Footer = () => {
  return (
    <Foot>
      <Container>
        <Links>
          <a href="#experience">Experiencia</a>
          <a href="#projects">Proyectos</a>
          <a href="#contact">Contáctame</a>
        </Links>
        <Social>
          <a href="https://github.com/simonrodriguezt" target="_blank" rel="noopener noreferrer"><i className="icon ion-social-github" /></a>
          <a href="https://linkedin.com/in/simonrodriguezt" target="_blank" rel="noopener noreferrer"><i className="icon ion-social-linkedin" /></a>
        </Social>
      </Container>
    </Foot>
  );
};

export default Footer;