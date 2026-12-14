// src/components/Header/index.jsx
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import Logo from '../../assets/logo-movies-project.png'
import { Container, Li, Menu, Nav } from './styles'

function Header() {
  const [changeBackground, setChangeBackground] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    function handleScroll() {
      setChangeBackground(window.scrollY > 150)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <Container $changeBackground={changeBackground}>
      <Link to="/" aria-label="Ir para a página inicial">
        <img src={Logo} alt="Logo Movies-project" />
      </Link>
      <Nav aria-label="Navegação principal">
        <Menu>
          <Li $isActive={pathname === '/'}>
            <Link to="/">Home</Link>
          </Li>
          <Li $isActive={pathname.includes('filmes')}>
            <Link to="/filmes">Filmes</Link>
          </Li>
          <Li $isActive={pathname.includes('series')}>
            <Link to="/series">Series</Link>
          </Li>
        </Menu>
      </Nav>
    </Container>
  )
}

export default Header
