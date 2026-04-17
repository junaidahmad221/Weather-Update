import { useState } from 'react';
import './App.css';
import './style.css'

function App() {

let[cityname,setcityname]=useState('')
let[weadetail,setweadetail]=useState()
let[fresult,setfresult]=useState('');

let getdata = (event)=>{
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=751d66e130befad396405dc13796a57c&units=metric`)
  .then((res)=>res.json())
  .then((finalres)=>{
    if(finalres.cod == "404"){
      setweadetail(undefined);
    }else{
      setweadetail(finalres);
    }
  })
  console.log(cityname);
  event.preventDefault()
  setcityname('')
}

  return (
    <>
     <div className='d1'>
      <h1>Weather App</h1>
      <form onSubmit={getdata}>
      <input placeholder='City Name' style={{padding:"10px 10px"}} value={cityname} onChange={(e)=>setcityname(e.target.value)}></input><button className='btn'>Submit</button>
      </form>
     </div>

     <div className='d2'>
        <div className='d3'>

          {(weadetail)!==undefined
          ?
          <>
          <h2>{weadetail.name} <span className='span'>{weadetail.sys.country}</span></h2>
          <h2> { weadetail.main.temp}</h2>
          <img src={`http://openweathermap.org/img/w/${weadetail.weather[0].icon}.png`}></img>
          <p>
            <b>{weadetail.weather[0].description}</b>
          </p> 
          </>
          :
          'No Data found'
          }
          
        </div>
     </div>
    </>
  );
}
export default App;
