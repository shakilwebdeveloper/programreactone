
import './App.css'
import Home from './home'
import Counter from './Counter'
import Batsman from './Batsman'
function App() {

function handleClick() {
  alert('I am Clicked')
  
}
const handClicked =() =>{
  alert('Click Me 3')
}

  return (
    <>
   <Counter></Counter>
   <Batsman></Batsman>
    <h1>Vite + React</h1>
     <Babu name = "Alomshadu"></Babu>
     <Babu tech='BBA'></Babu>
     <Student></Student>
     <MobileInformation></MobileInformation>
      <Home ></Home>
      <Home></Home>
      <Home></Home>
     <Family></Family>
     <button onClick={handleClick}>Click Me</button>
     <button onClick={handClicked}>Click me 3</button>
    
    </>
  )
};





function Babu (props) {
  console.log(props)
  return(
    <div className='border-2 p-4'  >
      <ul>
      <li className='text-2xl font-bold'>Md Parves Alom {props.name}</li>
      <li className='text-2xl font-bold'>Md Babu Alom {props.tech}</li>
      </ul>
    </div>
  )
}

function Student() {
  return(
    <div>
      <p> Name : MD Shakil Ahmed</p>
      <p> Address : Bangladesh, Jessore, Berampur, Fun Campas Mor</p>
      <p> Profession : Freelancer</p>

    </div>
  )
}

function MobileInformation() {
  return(
    <ul className='w-11/12 mx-auto flex gap-4'>
      <li className='border-2 p-1 my-2'> <span className='text-xl font-bold'>Model :</span> y36</li>
      <li className='border-2 p-1 my-2'> <span className='text-xl font-bold'>Display :</span>  6.64-inch LCD with a 90Hz refresh rate. </li>
      <li className='border-2 p-1 my-2'> <span className='text-xl font-bold'>Processor:</span>  Qualcomm Snapdragon 680 4G.</li>
      <li className='border-2 p-1 my-2'> <span className='text-xl font-bold'>RAM & Storage:</span>Available with 8GB of RAM (with extended memory) and 128GB or 256GB.</li>
      
    </ul>
  )
}

function Family() {
  return(
    <ul>
      <li>Father : Md Ruhul Amin</li>
      <li>Mother : Afroza Begum</li>
      <li> Sister : Shohagi + Sharmin</li>
      <li> Brother : Sharia Shakib</li>
      <li> Wife : Borsha Khatun</li>
      <li>Son : Shazad Ahmed Borson</li>
    </ul>
  )
}
export default App
