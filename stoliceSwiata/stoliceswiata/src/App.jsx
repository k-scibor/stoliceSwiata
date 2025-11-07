import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
const stolice = [{
    id: '1',
    name: 'Tokio',
    country: 'Japonia',
    population: 13960000,
},
{
    id: '2',
    name: 'Pary¿',
    country: 'Francia',
    population: 2141000,
},
{
    id: '3',
    name: 'Londyn',
    country: 'Wielka Brytania',
    population: 8980000,
},
{
    id: '4',
    name: 'Warszawa',
    country: 'Polska',
    population: 1795000,
},
{
    id: '5',
    name: 'Kair',
    country: 'Egipt',
    population: 9845000,
    }]
var przefiltrowane = stolice;
function szukaj(e) {
    //console.log(e.target.value);
    przefiltrowane = stolice.filter(stolica => stolica.name.includes(e.target.value));
    console.log(przefiltrowane);
    return (<div>
        {przefiltrowane.map(stolica =>
            <div key={stolica.id}>
                {stolica.name}
                {stolica.country}{stolica.population}
            </div>
        )}
    </div>);
}
function App() {
    //console.log(przefiltrowane);
  return (
      <>
          <input type="text" onChange={szukaj} defaultValue=""></input>
          
    </>
  )
}

export default App
