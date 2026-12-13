import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import Button from '../../components/Button'
import Modal from '../../components/Modal'
import Slider from '../../components/Slider'
import {
  getPopularSeries,
  getSeries,
  getTopSeries
} from '../../services/getData'
import { getImages } from '../../utils/getImages'
import { Background, Container, ContainerButtons, Info, Poster } from './styles'

function Series() {
  const [serie, setSerie] = useState()
  const [topSeries, setTopSeries] = useState()
  const [nowPlayingSeries, setNowPlayingSeries] = useState()
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    async function getAllData() {
      Promise.all([getSeries(), getTopSeries(), getPopularSeries()])
        .then(([movie, topMovies, nowPlayingMovies]) => {
          setSerie(movie)
          setTopSeries(topMovies)
          setNowPlayingSeries(nowPlayingMovies)
        })
        .catch((error) => console.error(error))
    }
    getAllData()
  }, [])

  return (
    <>
      {serie && (
        <Background $image={getImages(topSeries[0].backdrop_path)}>
          {showModal && (
            <Modal
              type="serie"
              dataId={topSeries[0].id}
              setShowModal={setShowModal}
            />
          )}
          <Container>
            <Info>
              <h1>{topSeries[0].name}</h1>
              <p>{topSeries[0].overview}</p>
              <ContainerButtons>
                <Button
                  red
                  onClick={() => navigate(`/detalhes/tv/${topSeries[0].id}`)}
                >
                  Mais detalhes
                </Button>
                <Button onClick={() => setShowModal(true)}>
                  Assista ao Trailler
                </Button>
              </ContainerButtons>
            </Info>
            <Poster>
              <img src={getImages(topSeries[0].poster_path)} />
            </Poster>
          </Container>
        </Background>
      )}
      {topSeries && (
        <Slider type="serie" info={topSeries} title={'Melhor Avaliados'} />
      )}
      {nowPlayingSeries && (
        <Slider
          type="serie"
          info={nowPlayingSeries}
          title={'Mais assistidos do Momento'}
        />
      )}
    </>
  )
}

export default Series
