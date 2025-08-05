
//cursor code
import React, { useRef } from 'react';
import Card from './Card';

const Foreground = ({ cardDetails, updateCard, removeCard }) => {
  const ref = useRef(null);

  return (
    <>
    <div ref={ref} className="foreground absolute w-full h-auto z-2 top-0 left-0 py-20 px-10 flex gap-12 flex-wrap">
      {cardDetails.map((item, idx) => (
        <Card 
          key={idx} 
          cardDet={item} 
          cardidx={idx} 
          reference={ref} 
          removeCard={removeCard}
          updateCard={updateCard}
        />
      ))}
    </div>
    </>
  );
};

export default Foreground;