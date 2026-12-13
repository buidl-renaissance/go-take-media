"use client";

import styled from "styled-components";

const Block = styled.section`
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
  padding: 28px 0 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.16);
`;

const Title = styled.h2`
  margin: 0;
  font-family: var(--font-display), "Arial Narrow", Impact, sans-serif;
  font-weight: 700;
  font-size: clamp(1.4rem, 2.4vw, 1.85rem);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #f7f7f5;
`;

const Kicker = styled.span`
  display: block;
  margin-top: 8px;
  color: #f7f7f5;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-size: 0.68rem;
  font-weight: 700;
`;

const Row = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 22px 28px;
  margin-top: 18px;
`;

const Tile = styled.a`
  && {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 104px;
    text-decoration: none;
    color: #f7f7f5;
  }

  &:hover span:first-of-type {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid #ffffff;
    outline-offset: 4px;
    border-radius: 16px;
  }
`;

const Icon = styled.span`
  display: block;
  width: 66px;
  height: 66px;
  margin-bottom: 6px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.45);
  overflow: hidden;
  background: #111;
  transition: transform 0.15s ease;

  img {
    display: block;
    width: 66px;
    height: 66px;
    object-fit: cover;
  }
`;

const Name = styled.span`
  font-size: 12px;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
`;

const Empty = styled.p`
  margin: 14px 0 0;
  color: rgba(247, 247, 245, 0.62);
  font-size: 0.92rem;
`;

export default function BlockMembers({ members }) {
  return (
    <Block>
      <Title>Russell Industrial Center</Title>
      <Kicker>Block Members</Kicker>
      {members?.length ? (
        <Row aria-label="Block Members">
          {members.map((member) => (
            <Tile key={member.slug || member.websiteUrl} href={member.websiteUrl}>
              <Icon aria-hidden="true">
                {member.logoUrl ? <img src={member.logoUrl} alt="" /> : null}
              </Icon>
              <Name>{member.name}</Name>
            </Tile>
          ))}
        </Row>
      ) : (
        <Empty>Block members could not be loaded.</Empty>
      )}
    </Block>
  );
}
