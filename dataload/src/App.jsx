
import { Suspense } from 'react';
import './App.css'
import Navbar from './Component/Navbar'
import PricingOption from './Component/PricingOption';



const pricingPromise = fetch('pricingData.json')
  .then(res => res.json());

function App() {


  return (
    <>
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        <Suspense
          fallback={<span className="loading loading-infinity loading-xl"></span>}>
          <PricingOption pricingPromise={pricingPromise}></PricingOption>
        </Suspense>
      </main>
    </>
  );
}

export default App
