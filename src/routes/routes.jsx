import { Route, Routes } from 'react-router-dom'

import Detail from '../containers/Detail'
import Home from '../containers/Home'
import Movies from '../containers/Movies'
import { NotFound } from '../containers/NotFound'
import Series from '../containers/Series'
import DefaultLayout from '../layout/DefaultLayout'

function Router() {
  return (
    <Routes>
      <Route element={<DefaultLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/filmes" element={<Movies />} />
        <Route path="/series" element={<Series />} />
        <Route path="/detalhes/:type/:id" element={<Detail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default Router
