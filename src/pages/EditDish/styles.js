import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin: 0 auto;
  .header-mobile {
    display: flex;
    margin-bottom: 10rem;
    width: 100vw;
  }
  .header-desktop {
    display: none;
  }
  > a {
    width: 36.4rem;
    display: flex;
    align-items: center;
    color: ${({ theme }) => theme.COLORS.WHITE};
    font-family: Poppins;
    font-size: 1.3rem;
    font-weight: 500;
    text-transform: uppercase;
    padding-bottom: 1rem;
    position: relative;
    left: -1rem;
    > svg {
      width: 0.8rem;
      height: 1.5rem;
    }
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    height: 100vh;
    .header-mobile {
      display: none;
    }
    .header-desktop {
      display: block;
      width: 100%;
      margin-bottom: 12rem;
    }
    height: 100vh;
    > a {
      margin-top: 0rem;
      width: 115rem;
      padding-bottom: 1rem;
      color: ${({ theme }) => theme.COLORS.WHITE};
      font-family: Poppins;
      font-size: 1.9rem;
      font-weight: 500;
      text-transform: uppercase;
    }
  }
`;

export const Form = styled.form`
  > header {
    .addDish {
      display: none;
    }
    .newDish {
      display: block;
      font-family: Poppins;
      font-size: 3.2rem;
      font-weight: 400;
      line-height: 140%;
      margin-bottom: 4.5rem;
      margin-top: 2rem;
      width: 36.4rem;
    }
  }
  .image-salad-category {
    width: 36.4rem;
    height: 30rem;
    display: flex;
    flex-direction: column;
    > .dish {
      margin-top: -1rem;
      margin-bottom: 1rem;
      font-family: Roboto;
      font-size: 1.6rem;
      font-weight: 400;
      line-height: 100%;
    }
    .uploadSimple {
      display: flex;
      flex-direction: column;
      justify-content: start;
      border: 0.1rem solid ${({ theme }) => theme.COLORS.WHITE};
      align-items: center;
      padding-left: 2.5rem;
      border-radius: 0.8rem;
      background-color: ${({ theme }) => theme.COLORS.BACKGROUND_800};
      border-radius: 0.8rem;
      height: 4.8rem;
      border: 0;
      margin-left: -0.5rem;
      margin-top: 1rem;
      outline: none;
      > .image {
        display: flex;
        align-items: center;
        height: 4.6rem;
        width: 36.4rem;
        margin-left: 1rem;
        label {
          display: flex;
          gap: 1rem;
          > img {
            position: relative;
          }
          > .select-image {
            margin-top: 0rem;
            width: 30rem;
            font-family: Poppins;
            font-size: 1.4rem;
            font-weight: 400;
            line-height: 2.4rem;
          }
        }
        > input {
          display: none;
          outline: none;
        }
      }
    }
    .inputs {
      height: 54.1rem;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 2.4rem;
      .name {
        display: flex;
        flex-direction: column;
        gap: 1.6rem;
        > label {
          font-family: Roboto;
          font-size: 1.6rem;
          font-weight: 400;
          line-height: 100%;
        }
        > input {
          height: 4.8rem;
          width: 100%;
          border-radius: 0.8rem;
          padding: 1.2rem;
          font-family: "Roboto", serif;
          font-size: 1.6rem;
          font-weight: 400;
          line-height: 100%;
          color: ${({ theme }) => theme.COLORS.WHITE};
          background-color: ${({ theme }) => theme.COLORS.BACKGROUND_800};
          border: 0;
          outline: none;
        }
      }
      .data {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 1.4rem;
        > label {
          font-family: Roboto;
          font-size: 1.6rem;
          font-weight: 400;
          line-height: 100%;
        }
        > select {
          border-radius: 0.8rem;
          width: 36.4rem;
          height: 4.8rem;
          background-color: ${({ theme }) => theme.COLORS.BACKGROUND_900};
          appearance: none;
          -webkit-appearance: none;

          background-image: url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cg clip-path='url(%23clip0_1_54)'%3E%3Cpath d='M8 10L12 14L16 10' stroke='%23ffffff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_1_54'%3E%3Crect width='24' height='24' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E%0A");

          background-repeat: no-repeat;
          background-position: right 1rem top 50%;
          background-size: 4rem 4rem;
          color: ${({ theme }) => theme.COLORS.GRAY_100};
          font-family: Poppins;
          font-size: 1.4rem;
          font-weight: 400;
          line-height: 2.6rem;
          padding: 0 2.4rem;
          border: 0;
          outline: none;
        }
      }
    }
  }
  .section {
    width: 36.4rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-bottom: 1.5rem;
    gap: -1rem;
    > .ingredients {
      display: flex;
      flex-direction: row;
      justify-content: center;
      > section {
        position: relative;
        .tags {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
          width: 36.4rem;
          background-color: ${({ theme }) => theme.COLORS.BACKGROUND_800};
          border-radius: 0.8rem;
          margin-bottom: 2rem;
          margin-top: 1.6rem;
          padding: 0.7rem 0.5rem;
        }
      }
    }
    .price {
      display: flex;
      flex-direction: column;
      gap: 1.6rem;
      label {
        font-family: Roboto;
        font-size: 1.6rem;
        font-weight: 400;
        line-height: 100%;
      }
      > input {
        height: 4.8rem;
        width: 100%;
        border-radius: 0.8rem;
        padding: 1.2rem;
        font-family: "Roboto", serif;
        font-size: 1.6rem;
        font-weight: 400;
        line-height: 100%;
        color: ${({ theme }) => theme.COLORS.WHITE};
        background-color: ${({ theme }) => theme.COLORS.BACKGROUND_800};
        border: 0;
        outline: none;
      }
    }
  }
  .description {
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
    label {
      font-family: Roboto;
      font-size: 1.6rem;
      font-weight: 400;
      line-height: 100%;
    }
  }
  .buttons {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 1.3rem;
    .remove {
      > button {
        width: 16.4rem;
        height: 4.8rem;
        padding-right: 1.5rem;
        padding-left: 1.5rem;
        border-radius: 0.5rem;
        color: ${({ theme }) => theme.COLORS.WHITE};
        background-color: ${({ theme }) => theme.COLORS.BACKGROUND_800};
        border: 0;
        text-align: center;
        font-family: Poppins;
        font-size: 1.4rem;
        font-weight: 500;
        line-height: 2.4rem;
        outline: none;
      }
    }
    .saveChanges {
      > button {
        width: 16.4rem;
        height: 4.8rem;
        padding-right: 1.5rem;
        padding-left: 1.5rem;
        border-radius: 0.5rem;
        color: ${({ theme }) => theme.COLORS.WHITE};
        background-color: ${({ theme }) => theme.COLORS.RED_200};
        border: 0;
        text-align: center;
        font-family: Poppins;
        font-size: 1.4rem;
        font-weight: 500;
        line-height: 2.4rem;
        outline: none;
      }
    }
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    margin-top: 3rem;
    margin-bottom: 3rem;
    .image-salad-category {
      width: 113.7rem;
      height: 10rem;
      flex-direction: row;
      justify-content: end;
      margin-top: 4.5rem;
      position: relative;
      > .dish {
        left: 0rem;
        height: 1rem;
        top: -0.5rem;
        position: absolute;
      }
      > .uploadSimple {
        margin-right: 2rem;
        width: 25rem;
        height: 4.8rem;
        position: relative;
        top: 0.6rem;
        > .image {
          margin-left: 17rem;
          label {
            > .select-image {
              position: relative;
              top: 0rem;
              width: 35.5rem;
            }
          }
        }
      }
      .inputs {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 2rem;
        height: 5rem;
        width: 87.1rem;
        .name {
          width: 60rem;
          position: relative;
          top: -0.1rem;
          input {
            outline: revert;
          }
        }
        .data {
          > select {
            outline: revert;
          }
        }
      }
    }
    .section {
      width: 113.7rem;
      height: 9.7rem;
      flex-direction: row;
      justify-content: flex-start;
      gap: 2rem;
      position: relative;
      > .ingredients {
        > section {
          .tags {
            width: 83.4rem;
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 1.5rem;
            background-color: ${({ theme }) => theme.COLORS.BACKGROUND_800};
            border-radius: 0.8rem;
            margin-bottom: 2rem;
            margin-top: 1.6rem;
            padding: 0.8rem 0.5rem;
          }
        }
      }
      > .price {
        position: relative;
        margin-top: 0.2rem;
        width: 40rem;
        input {
          outline: revert;
        }
      }
    }
    .buttons {
      display: flex;
      gap: 2rem;
      width: 17.7rem;
      position: relative;
      left: 79rem;
    }
  }
`;
