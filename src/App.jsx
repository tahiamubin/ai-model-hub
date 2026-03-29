
import { Suspense, useState } from 'react'
import './App.css'
import Banner from './component/Banner'
import Footer from './component/Footer'
import Models from './component/Models'
import NavBar from './component/NavBar'
import Cart from './component/Cart'

function App() {

  const getModel = async () => {
    const res = await fetch("/model.json");
    return res.json();
  }
  const modelPromise = getModel();
  const [activeTab , setActiveTab] = useState("model");
  //console.log(activeTab)
  const [carts, setCarts] = useState([]);


  return (
    <>
    <NavBar></NavBar>
    <Banner></Banner>
    
    <div>
      
      {/* name of each tab group should be unique */}
<div className="tabs tabs-box justify-center p-5" >
  <input
  onClick={() => setActiveTab("model")}
   type="radio" name="my_tabs_1" className="tab rounded-2xl text-black text-2xl px-5" aria-label="Models" defaultChecked/>
  <input
  onClick={() => setActiveTab("cart")}
  type="radio" name="my_tabs_1" className="tab rounded-2xl text-black text-2xl px-5" aria-label={`Carts (${carts.length})`}  />
  
</div>
  
    </div>
   
     <Suspense  className="loading loading-dots loading-xl" >
       {activeTab === "model" && <Models modelPromise={modelPromise} carts= {carts}
       setCarts = {setCarts}></Models>}
     </Suspense>
     {activeTab === "cart" && <Cart carts= {carts} setCarts= {setCarts}></Cart>}
    
    <Footer></Footer>
    </>
  )
}

export default App
