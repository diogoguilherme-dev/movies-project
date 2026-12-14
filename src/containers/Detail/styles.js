import styled, { keyframes } from 'styled-components'

import { device } from '../../styles/breakpoints'

const scale = keyframes`
  from {
    transform: scale(0);
  }
  to {
    transform: scale(1);
  }
`

export const Background = styled.div`
  background-image: url(${(props) => props.$image});
  height: 50vh;
  min-height: 340px;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 115px;
    background-image: linear-gradient(to top, #000, rgba(0, 0, 0, 0));
  }
`

export const Container = styled.section`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  max-width: 1500px;
  margin: -100px auto 0;
  padding: 0 20px;

  @media ${device.laptop} {
    flex-direction: column;
    align-items: center;
    margin-top: -120px;
  }
`

export const Cover = styled.figure`
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;

  img {
    width: 100%;
    max-width: 400px;
    border-radius: 30px;
    box-shadow: rgb(100 100 111 / 20%) 0px 7px 29px 0px;
    object-fit: cover;
    animation: ${scale} 0.5s linear;
  }

  @media ${device.laptop} {
    img {
      max-width: 300px;
      border-radius: 24px;
    }
  }

  @media ${device.mobile} {
    img {
      max-width: 230px;
      border-radius: 20px;
    }
  }
`

export const Info = styled.div`
  padding: 20px;
  width: 55%;
  z-index: 3;
  display: flex;
  align-items: flex-start;
  flex-direction: column;

  h1 {
    font-size: clamp(1.75rem, 4vw, 3.125rem);
    font-weight: 700;
    color: #fff;
  }

  p {
    font-weight: 500;
    font-size: clamp(0.95rem, 1.4vw, 1.1rem);
    line-height: 1.6;
    color: #fff;
    margin-top: 20px;
    margin-bottom: 30px;
  }

  @media ${device.laptop} {
    width: 100%;
    align-items: center;
    text-align: center;
    padding: 10px;
  }
`

export const ContainerData = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  width: 100%;

  article {
    display: flex;
    flex-direction: column;
    max-width: 1000px;
    width: 100%;
    margin: 20px 0;
  }

  h3 {
    color: #fff;
    font-size: clamp(1.1rem, 2vw, 1.25rem);
    font-weight: 700;
    margin-bottom: 12px;
  }

  iframe {
    width: 100%;
    aspect-ratio: 16 / 9;
    border: none;
    border-radius: 12px;
  }
`

export const InvalidInfo = styled.section`
  width: 100%;
  min-height: 80vh;
  padding: 0 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 24px;

  h2 {
    color: #fff;
    font-size: clamp(1.25rem, 3vw, 2rem);

    span {
      color: #ff0000;
    }
  }

  button {
    height: 44px;
    padding: 0 24px;
    border-radius: 10px;
    border: 2px solid transparent;
    background-color: #fff;
    color: #000;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background-color: #696969;
      color: #fff;
      border-color: #4d4d4d;
    }

    &:active {
      background-color: #222222;
      border-color: #363636;
    }
  }
`
