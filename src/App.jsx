import { Suspense } from 'react';
import Countries from './components/Countries/Countries';

const countriesPromise = fetch('https://restcountries.com/v3.1/independent?status=true')
  .then(res => res.json());

function App() {
  return (
    <Suspense fallback={<h3>Nadir vai going..</h3>}>
      <Countries countriesPromise={countriesPromise} />
    </Suspense>
  );
}

export default App;
