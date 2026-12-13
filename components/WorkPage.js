"use client";

import styled from "styled-components";
import { featuredWork, workIndex } from "../lib/content";

const Wrap = styled.article`
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
  padding-top: 36px;
`;

const Title = styled.h1`
  margin: 0;
  font-family: var(--font-display), "Arial Narrow", Impact, sans-serif;
  font-size: clamp(3rem, 7vw, 5.6rem);
  line-height: 0.88;
  letter-spacing: -0.03em;
  text-transform: uppercase;
`;

const Lede = styled.p`
  max-width: 42rem;
  color: rgba(247, 247, 245, 0.8);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px 14px;
  margin-top: 22px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.figure`
  margin: 0;

  img {
    display: block;
    width: 100%;
    height: 280px;
    object-fit: cover;
    background: #111;
  }

  figcaption {
    padding-top: 8px;
  }

  strong {
    display: block;
  }

  span {
    color: rgba(247, 247, 245, 0.68);
    font-size: 0.9rem;
  }
`;

const Index = styled.section`
  margin-top: 48px;
`;

const Sub = styled.h2`
  margin: 0 0 8px;
  font-family: var(--font-display), "Arial Narrow", Impact, sans-serif;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  font-size: 1.8rem;
`;

const List = styled.ol`
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid rgba(255, 255, 255, 0.16);
`;

const Row = styled.li`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 16px;
  padding: 10px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);

  span {
    color: rgba(247, 247, 245, 0.68);
    text-align: right;
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    span {
      text-align: left;
    }
  }
`;

export default function WorkPage() {
  return (
    <Wrap>
      <Title>Work</Title>
      <Lede>
        Published on Go Take Media under Clark Bishop III, Founder and Executive Producer. The
        credit next to each title is the one listed with that piece.
      </Lede>
      <Grid>
        {featuredWork.map((piece) => (
          <Card key={piece.title}>
            <img src={piece.image} alt={piece.alt} />
            <figcaption>
              <strong>{piece.title}</strong>
              <span>{piece.credit}</span>
            </figcaption>
          </Card>
        ))}
      </Grid>
      <Index>
        <Sub>Credits</Sub>
        <Lede>The full list published on that work page, including pieces without a still here.</Lede>
        <List>
          {workIndex.map(([title, credit]) => (
            <Row key={title}>
              <strong>{title}</strong>
              {credit ? <span>{credit}</span> : <span />}
            </Row>
          ))}
        </List>
      </Index>
    </Wrap>
  );
}
