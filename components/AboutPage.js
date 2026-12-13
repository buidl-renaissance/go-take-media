"use client";

import styled from "styled-components";
import { aboutParagraphs, creatives, founder, shotClock } from "../lib/content";

const Wrap = styled.article`
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
  padding-top: 36px;
`;

const Title = styled.h1`
  margin: 0 0 8px;
  font-family: var(--font-display), "Arial Narrow", Impact, sans-serif;
  font-size: clamp(3rem, 7vw, 5.6rem);
  line-height: 0.88;
  letter-spacing: -0.03em;
  text-transform: uppercase;
`;

const Deck = styled.p`
  max-width: 40rem;
  margin: 0 0 28px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 0.92rem;
  font-weight: 700;
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 28px;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-height: 720px;
    object-fit: cover;
  }
`;

const Copy = styled.div`
  p {
    margin: 0 0 16px;
  }
`;

const Signoff = styled.p`
  font-family: var(--font-display), "Arial Narrow", Impact, sans-serif;
  font-size: clamp(2rem, 4vw, 3rem);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin: 8px 0 0;
`;

const Sub = styled.h2`
  margin: 48px 0 12px;
  font-family: var(--font-display), "Arial Narrow", Impact, sans-serif;
  font-size: clamp(2rem, 4vw, 2.8rem);
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

const Role = styled.p`
  margin: 0 0 14px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-size: 0.78rem;
  font-weight: 700;
`;

const People = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const Person = styled.li`
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 16px;

  strong {
    display: block;
  }

  span {
    color: rgba(247, 247, 245, 0.7);
    font-size: 0.92rem;
  }
`;

const Shot = styled.section`
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 22px;
  align-items: center;
  margin-top: 18px;

  img {
    display: block;
    width: 100%;
    height: 340px;
    object-fit: cover;
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    img {
      height: 280px;
    }
  }
`;

export default function AboutPage() {
  return (
    <Wrap>
      <Title>About</Title>
      <Deck>Go Take Media is a full service creative production company based in Detroit, MI.</Deck>
      <Columns>
        <Copy>
          <p>We believe in the power of Self Determination.</p>
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Signoff>Go Take The World.</Signoff>
        </Copy>
        <img
          src="/images/set.webp"
          alt="A set photograph published on Go Take Media’s Creatives page"
        />
      </Columns>

      <Sub>Clark Bishop III</Sub>
      <Role>{founder.role}</Role>
      <Copy>
        {founder.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </Copy>

      <Sub>Creatives</Sub>
      <People>
        {creatives.map((person) => (
          <Person key={person.name}>
            <strong>{person.name}</strong>
            <span>{person.note}</span>
          </Person>
        ))}
      </People>

      <Sub>Shot Clock</Sub>
      <Shot>
        <img
          src="/images/creatives.webp"
          alt="Photograph published on Go Take Media’s Creatives page"
        />
        <div>
          <Role>EP000 · Jimel Primm, Photographer</Role>
          <p>{shotClock}</p>
        </div>
      </Shot>
    </Wrap>
  );
}
