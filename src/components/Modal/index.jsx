import { useEffect, useState } from 'react'

import { getMovieVideos, getSerieVideos } from '../../services/getData'
import { Background, Container } from './styles'

function Modal({ type, dataId, setShowModal }) {
  const [movie, setMovie] = useState()

  useEffect(() => {
    if (type === 'filme') {
      async function getMovie() {
        setMovie(await getMovieVideos(dataId))
      }

      getMovie()
    }
    if (type === 'serie') {
      async function getSerie() {
        setMovie(await getSerieVideos(dataId))
      }

      getSerie()
    }
  }, [])

  console.log(dataId)

  return (
    <Background onClick={() => setShowModal(false)}>
      {movie && (
        <Container>
          <iframe
            src={`https://www.youtube.com/embed/${movie[0].key}`}
            title={'Youtube Video Player'}
            height="500px"
            width="100%"
          ></iframe>

          <p>Clique fora para fechar</p>
        </Container>
      )}
    </Background>
  )
}

export default Modal
