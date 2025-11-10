
import { Suspense } from 'react'
import './App.css'
import Countries from './components/countries/countries'


const promisedCountries = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json())


function App() {

  return (
    <>
      <h3>React World On The Go</h3>

      <Suspense fallback={<h2>Loading Countries...</h2>}>
        
    <Countries promisedCountries={promisedCountries}></Countries>
      </Suspense>
        
    </>
  )
}

export default App
