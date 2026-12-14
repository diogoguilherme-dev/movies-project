import styled from 'styled-components'

import { device } from '../../styles/breakpoints'

export const Container = styled.header`
  z-index: 99;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 90px;
  width: 100%;
  padding: 0 50px;
  background-color: ${(props) =>
    props.$changeBackground ? '#000' : 'transparent'};
  transition: background-color 0.8s ease-in-out;

  img {
    width: clamp(150px, 22vw, 280px);
    height: auto;
    display: block;
  }

  @media ${device.tablet} {
    min-height: 75px;
    padding: 0 24px;
  }

  @media ${device.mobile} {
    min-height: 68px;
    padding: 0 16px;
  }
`

export const Nav = styled.nav``

export const Menu = styled.ul`
  display: flex;
  align-items: center;
  list-style: none;
  gap: 50px;

  @media ${device.tablet} {
    gap: 24px;
  }

  @media ${device.mobile} {
    gap: 16px;
  }
`

export const Li = styled.li`
  font-weight: 600;
  cursor: pointer;
  font-size: clamp(1rem, 2vw, 1.5rem);
  position: relative;

  a {
    color: #ffffff;
  }

  &::after {
    content: '';
    width: ${(props) => (props.$isActive ? '100%' : 0)};
    height: 3px;
    background-color: #ff0000;
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    transition: width 0.5s ease-in-out;
  }

  &:hover::after {
    width: 100%;
  }
`
