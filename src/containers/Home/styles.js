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

export const Background = styled.section`
  position: relative;
  background-image: url(${(props) => props.$img});
  min-height: 100vh;
  background-position: center;
  background-size: cover;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 120px 20px 60px;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.55);
    z-index: 1;
  }
`

export const Container = styled.div`
  z-index: 2;
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  width: 100%;
  max-width: 1500px;
  gap: 40px;

  @media ${device.laptop} {
    flex-direction: column-reverse;
    text-align: center;
    gap: 28px;
  }
`

export const Info = styled.div`
  padding: 20px;
  width: 50%;

  h1 {
    font-size: clamp(2rem, 5vw, 4.5rem);
    font-weight: 700;
    color: #fff;
    line-height: 1.1;
  }

  p {
    font-size: clamp(0.95rem, 1.5vw, 1.25rem);
    font-weight: 500;
    color: #fff;
    margin-top: 24px;
    margin-bottom: 40px;
    line-height: 1.5;
  }

  @media ${device.laptop} {
    width: 100%;
    padding: 0 10px;
    display: flex;
    flex-direction: column;
    align-items: center;

    p {
      max-width: 680px;
      margin: 20px 0 32px;
    }
  }
`

export const Poster = styled.figure`
  img {
    width: 380px;
    border-radius: 30px;
    object-fit: cover;
    animation: ${scale} 0.5s linear;
  }

  @media ${device.laptop} {
    img {
      width: 280px;
      border-radius: 24px;
    }
  }

  @media ${device.mobile} {
    img {
      width: 210px;
      border-radius: 20px;
    }
  }
`

export const ContainerButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;

  @media ${device.laptop} {
    justify-content: center;
  }
`
