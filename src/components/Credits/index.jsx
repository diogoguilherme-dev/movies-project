// src/components/Credits/index.jsx
import { getImages } from '../../utils/getImages'
import { Container, Title } from './styles'

function Credits({ credits }) {
  return (
    <section aria-label="Elenco principal">
      <Title>Créditos</Title>
      {credits && credits.length > 0 && (
        <Container>
          {credits.slice(0, 5).map((artist) => (
            <li key={artist.id}>
              <figure>
                <img
                  src={getImages(artist.profile_path)}
                  alt={artist.original_name}
                  loading="lazy"
                />
                <figcaption>{artist.original_name}</figcaption>
              </figure>
            </li>
          ))}
        </Container>
      )}
    </section>
  )
}

export default Credits
