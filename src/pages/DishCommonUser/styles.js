import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";
import { Link } from "react-router-dom";

export const Container = styled.div`
  display: grid;
  grid-template-rows: 9.4rem 9rem 73.5rem 7.7rem;
  grid-template-areas:
    "header"
    "link"
    "content"
    "footer";
  .mobile-header {
    display: flex;
    margin-bottom: 10rem;
    width: 100vw;
  }
  .desktop-header {
    display: none;
  }
  > main {
    grid-area: content;
    display: flex;
    flex-direction: column;
    align-items: center;

    margin: 5rem auto 10rem auto;

    .dish {
      > .restaurantDish {
        width: 26.4rem;
        height: 26.4rem;
        margin-bottom: 2rem;
        position: relative;
        left: 3.5rem;
      }
      .salad-ingredients {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2.4rem;
        padding: 0 1.5rem;
        margin-bottom: 2.4rem;
        h1 {
          color: ${({ theme }) => theme.COLORS.WHITE};
          font-family: Poppins;
          font-weight: 500;
          font-size: 2.7rem;
          margin-bottom: -1rem;
        }
        p {
          color: ${({ theme }) => theme.COLORS.WHITE};
          font-family: Poppins;
          font-weight: 400;
          text-align: justify;
          font-size: 1.6rem;
        }
      }
      .tags {
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 1rem;
        margin-bottom: 0rem;
        padding: 0 1.5rem;
      }
      .custom-button {
        width: 30rem;
        height: 4.8rem;
        margin-bottom: 2.4rem;
        > button {
          font-size: 1.6rem;
        }
      }
    }
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    height: 100vh;
    display: grid;
    grid-template-rows: 9.4rem 15.5rem 65rem 7.7rem;
    grid-template-areas:
      "header"
      "link"
      "content"
      "footer";
    .mobile-header {
      display: none;
    }
    .desktop-header {
      display: flex;
      gap: 1rem;
    }
    .icon {
      display: none;
    }
    > main {
      grid-area: content;
      width: 110rem;
      height: 50rem;
      flex-direction: row;
      margin: 3rem auto 10.84rem auto;
      gap: 4rem;
      > .dish {
        display: flex;
        gap: 9rem;
        align-items: center;
        > .restaurantDish {
          width: 39rem;
          height: 39rem;
          left: 5rem;
        }
        .salad-ingredients {
          width: 70rem;
          align-items: flex-start;
          margin-bottom: 1rem;
          > h1 {
            color: ${({ theme }) => theme.COLORS.WHITE};
            font-size: 4rem;
            line-height: 140%;
            margin-bottom: 1rem;
          }
          > p {
            color: ${({ theme }) => theme.COLORS.WHITE};
            font-size: 2.4rem;
            line-height: 140%;
            margin-bottom: 2.4rem;
          }
        }
        .tags {
          justify-content: flex-start;
          margin-bottom: 4rem;
          gap: 2rem;
        }
      }
    }
  }

`;

export const ReturnLink = styled(Link)`
  position: relative;
  left: -4rem;
  grid-area: link;
  height: 6rem;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 32rem;
  margin: 0.5rem auto auto auto;
  > img {
    width: 3.1rem;
    height: 2.8rem;
  }
  > p {
    display: flex;
    align-items: center;
    color: ${({ theme }) => theme.COLORS.WHITE};
    font-family: Poppins;
    font-size: 1.9rem;
    font-weight: 500;
    text-transform: uppercase;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    grid-area: link;
    width: 113rem;
    margin: 3rem auto auto auto;
    flex-direction: row;
    display: flex;
    flex-direction: row;
    justify-content: start;
    gap: 0.5rem;
    > img {
      width: 3.2rem;
      height: 3.2rem;
    }
    > p {
      font-size: 2.4rem;
      font-weight: 700;
      line-height: 140%;
    }
  } 
  
`;

export const ButtonAlignmentCount = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  width: 30rem;
  .count {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    position: relative;
    top: -1rem;
    span {
      color: ${({ theme }) => theme.COLORS.WHITE};
      font-family: Roboto;
      font-size: 2rem;
      font-weight: 700;
      line-height: 160%;
    }
  }
  .custom-button {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 17rem;
    height: 3.2rem;
    font-family: Poppins;
    font-size: 0.9rem;
    font-weight: 500;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    flex-direction: row;
    width: 32.5rem;
    gap: 1rem;
    .count {
      align-items: center;
      gap: 1rem;
      span {
        font-size: 2rem;
      }
    }
    .custom-button {
      width: 20rem;
      height: 4.8rem;
    }
  }
`;
