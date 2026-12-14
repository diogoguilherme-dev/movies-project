import { createGlobalStyle } from 'styled-components'

export default createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    outline: none;
    text-decoration: none;
    font-family: 'Montserrat', sans-serif;
  }

  html,
  body {
    background: #000;
    scroll-behavior: smooth;
    overflow-x: hidden;
    width: 100%;
  }

  body::-webkit-scrollbar {
    display: none;
  }
`
