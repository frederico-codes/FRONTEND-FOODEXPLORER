import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.1rem;
  width: 100vw;
  heigth: 11.4rem;
  padding: 4rem 1rem 2rem 1rem;
  background-color: ${({ theme }) => theme.COLORS.BACKGROUND_700};
  margin-left: -0.5rem;
  margin-bottom: -0.9rem;
  position: fixed;
  top: 0;
  z-index: 999;
  > .list {
    margin-right: 6rem;
  }
  > img {
    width: 2.5rem;
    height: 2.5rem;
  }
  > div {
    display: flex;
    align-items: center;
    position: relative;
    h2 {
      font-family: "Roboto", serif;
      font-size: 2.1rem;
      font-weight: 700;
      margin-right: 6rem;
    }
    .positionZero {
      position: relative;
      width: 3.8rem;
      height: 3.8rem;
    }
    > .smallZero {
      position: absolute;
      top: -0.5rem;
      right: -0.5rem;
      background-color: ${({ theme }) => theme.COLORS.RED_300};
      display: flex;
      width: 2rem;
      height: 2rem;
      padding: 1rem 1rem;
      justify-content: center;
      align-items: center;
      border-radius: 9.9rem;
    }
  }
`;
