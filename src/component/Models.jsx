import React, { use, useState } from 'react';
import ModelCard from './ModelCard';

const Models = ({modelPromise, carts, setCarts}) => {
    const models = use(modelPromise);
    //console.log(models)
   
    return (
        <div className='container mx-auto'>

            <div className='text-center p-2 my-6'>
                <h1 className='text-5xl font-bold'>Choose Your AI Model</h1>
                <p className='text-mist-400'>One subscription gives you access to all frontier AI models</p>
            </div>

            <div className='sm:grid grid-cols-3 grid-cols-1'>
                {
                    models.map(model => 
                        <ModelCard key={model.id} model = {model} carts = {carts} setCarts={setCarts}></ModelCard>
                    )
                }
            </div>
            
        </div>
    );
};

export default Models;