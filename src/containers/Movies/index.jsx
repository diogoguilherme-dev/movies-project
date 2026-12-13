import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import Button from '../../components/Button'
import Modal from '../../components/Modal'
import Slider from '../../components/Slider'
import {
  getMovies,
  getNowPlayingMovies,
  getTopMovies
} from '../../services/getData'
import { getImages } from '../../utils/getImages'
import { Background, Container, ContainerButtons, Info, Poster } from './styles'

function Movies() {
  const [movie, setMovie] = useState()
  const [topMovies, setTopMovies] = useState()
  const [nowPlayingMovies, setNowPlayingMovies] = useState()
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)
  useEffect(() => {
    async function getAllData() {
      Promise.all([getMovies(), getTopMovies(), getNowPlayingMovies()])
        .then(([movie, topMovies, nowPlayingMovies]) => {
          setMovie(movie)
          setTopMovies(topMovies)
          setNowPlayingMovies(nowPlayingMovies)
        })
        .catch((error) => console.error(error))
    }
    getAllData()
  }, [])

  return (
    <>
      {movie && (
        <Background $image={getImages(topMovies[0].backdrop_path)}>
          {showModal && (
            <Modal
              type="filme"
              dataId={topMovies[0].id}
              setShowModal={setShowModal}
            />
          )}
          <Container>
            <Info>
              <h1>{topMovies[0].title}</h1>
              <p>{topMovies[0].overview}</p>
              <ContainerButtons>
                <Button
                  red
                  onClick={() => navigate(`/detalhes/movie/${topMovies[0].id}`)}
                >
                  Mais detalhes
                </Button>
                <Button onClick={() => setShowModal(true)}>
                  Assista ao Trailler
                </Button>
              </ContainerButtons>
            </Info>
            <Poster>
              <img src={getImages(topMovies[0].poster_path)} />
            </Poster>
          </Container>
        </Background>
      )}
      {topMovies && (
        <Slider info={topMovies} title={'Melhor Avaliados'} type="movie" />
      )}
      {nowPlayingMovies && (
        <Slider
          info={nowPlayingMovies}
          title={'Mais assistidos do Momento'}
          type="movie"
        />
      )}
    </>
  )
}

export default Movies
