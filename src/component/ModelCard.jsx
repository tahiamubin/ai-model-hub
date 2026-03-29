import React, { useState } from 'react';
import { toast } from 'react-toastify';
 

const ModelCard = ({model, carts, setCarts}) => {
    const [subscribe, setSubscribe] = useState(false);
    const handleSubscription = () => {
        setSubscribe(true);

        const isFound = carts.find(item => item.id === model.id)
        if (isFound){
          toast.error("Item has already been added!")
          return;
        }

        setCarts([...carts, model]);
        toast.success("Item is added to cart!")
    }
    return (
        <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img  className='h-40 w-40 object-contain'
      src={model.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title text-2xl font-bold">{model.title}</h2>
    <p>{model.description}</p> 
    <h1 className='text-2xl font-bold flex'>{model.price ===0 ? <p className='text-green-600'>Free</p> : model.price}<span><p className='text-gray-600 font-medium'>/month</p></span></h1>
    <div className="card-actions justify-end">
      <button className="btn bg-red-600 rounded-2xl p-7 text-white text-2xl font-bold w-full" 
      onClick={handleSubscription}> {subscribe? "Subscribed" : "Subscribe Now"}
        </button>
    </div>
  </div>
                        </div>
    );
};

export default ModelCard;