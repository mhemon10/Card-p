import React from 'react';
import Pfeature from './Pfeature';

const PricingCard = ({ pricing }) => {
    console.log(pricing);
    return (
      <div className="border bg-amber-200 rounded-2xl m-3.5 p-4 shadow-xl ">
        <h1 className="text-6xl"> {pricing.title}</h1>
        <h4 className="text-3xl">{pricing.price}</h4>
        {/* card body */}
        <div>
          <p className="bg-amber-400 rounded-xl mt-10 p-4">
            {pricing.description}
          </p>
                {
                    pricing.features.map((feature, index) =>
                        <Pfeature key = {index} feature={feature}>
                        
                    </Pfeature>)
                }
        </div>
      </div>
    );
};

export default PricingCard;