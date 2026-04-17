import Header from '@/components/Header'
import MovieList from '@/components/MovieList'
import ErrorBoundary from '@/common/ErrorBoundary'
import { Provider } from 'react-redux'
import { store } from '@/redux/store'

function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <main className='min-h-screen flex flex-col'>
          <Header />
          <section className='px-9 overflow-auto mt-20 flex-1 pb-8'>
            <MovieList />
          </section>
        </main>
      </Provider>
    </ErrorBoundary>
  )
}

export default App
