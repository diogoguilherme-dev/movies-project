// src/components/SpanGenres/index.jsx
import { Container } from './styles'

function SpanGenres({ genres }) {
  return (
    <Container aria-label="Gêneros">
      {genres && genres.map((genre) => <li key={genre.id}>{genre.name}</li>)}
    </Container>
  )
}

export default SpanGenres
