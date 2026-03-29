import React from 'react';
import { toast } from 'react-toastify';

const Cart = ({carts, setCarts}) => {
    const totalPrice = carts.reduce((sum,item) => sum + item.price, 0)
    //console.log(carts);
    const handlePayDelete = () => {
         setCarts([]);
         toast.success("Payment successful!");

    }
    const handleDeleteCarts = (item) => {
        console.log(item);
        const filterArray = carts.filter (c => c.id !== item.id)
        setCarts(filterArray);
        toast.success("Item deleted!");
    }
         
    
    return (
    <div className='container mx-auto'>
           <div >
             <h1 className='text-5xl font-bold p-5'>Your Cart</h1>
           </div>
            {
                (carts.length === 0 && <p className='text-3xl text-center text-gray-800'>
                    Your cart is empty</p>  )

            }
          
           <div >
               {
                carts.map(item =>  
                    <div key = {item.id}>
                        <div className='justify-between flex p-10'>
                        <div>
                            <img className='h-20 w-20 object-contain' src={item.image} alt="" />
                            <div>
                                <h1 className='text-4xl font-bold py-5'>{item.title}</h1>
                            <p className='text-gray-600'>{item.description}</p>
                            </div>
                        </div>
                        <div className='flex'>
                            
                            <div className='flex gap-2'>
                                <h1 className='text-3xl font-bold'>${item.price}</h1>
                                <img src="" alt="" />
                                <div onClick={() => handleDeleteCarts(item)}>
                                    <h1 className='btn rounded-full bg-red-400'>X</h1>
                                </div>
                            </div>
                        </div>
                        </div>
                        
                     </div>
                )
               }
           </div>
           <div className='btn btn-neutral w-full text-3xl font-bold my-5 justify-between p-7'>
                <button  >Total</button>
                <p>  {totalPrice}$</p>
            </div>
       

       {/* proceed to pay */}
            <div 
              onClick={ handlePayDelete}
            className='btn justify-center bg-red-600 text-white w-full text-3xl font-bold my-5 p-7'>
               <p>proceed to pay</p>
               
            </div>
    </div>
    );
};

export default Cart;