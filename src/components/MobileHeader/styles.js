import styled from "styled-components";

export const Container = styled.div`
  grid-area: header;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  width: 100vw;
  heigth: 11.4rem;
  padding: 4rem 1rem 2.5rem 1rem;
  background-color: ${({ theme }) => theme.COLORS.BACKGROUND_700};
  margin-left: -0.5rem;
  position: fixed;
  top: 0;
  z-index: 999;
  > img.list {
    margin-right: 6rem;
    margin-left: -4rem;
  }
  > img {
    width: 2.5rem;
    height: 2.5rem;
  }
  > div {
    display: flex;
    align-items: center;
    gap: 1rem;
    h2 {
      font-family: "Roboto", serif;
      font-size: 2.1rem;
      font-style: normal;
      font-weight: 700;
      line-height: normal;
    }
    p {
      color: ${({ theme }) => theme.COLORS.CIANO};
      font-family: "Roboto", serif;
      font-size: 1.2rem;
      font-style: normal;
      font-weight: 400;
      line-height: 160%;
    }
  }
`;
