import { useEffect, useState } from 'react'

import { getMovieVideos, getSerieVideos } from '../../services/getData'
import { Background, Container } from './styles'

function Modal({ type, dataId, setShowModal }) {
  const [videos, setVideos] = useState([])

  useEffect(() => {
    async function loadVideos() {
      const isMovie = type === 'movie' || type === 'filme'
      const result = isMovie
        ? await getMovieVideos(dataId)
        : await getSerieVideos(dataId)

      setVideos(result || [])
    }

    if (dataId) {
      loadVideos()
    }
  }, [type, dataId])

  return (
    <Background onClick={() => setShowModal(false)}>
      <Container
        role="dialog"
        aria-modal="true"
        aria-label="Player de trailer"
        onClick={(e) => e.stopPropagation()}
      >
        {videos.length > 0 ? (
          <iframe
            src={`https://www.youtube.com/embed/${videos[0].key}`}
            title="Youtube Video Player"
            allowFullScreen
          />
        ) : (
          <p>Trailer indisponível</p>
        )}
        <p>Clique fora para fechar</p>
      </Container>
    </Background>
  )
}

export default Modal
