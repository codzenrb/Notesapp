import React, { useState, useEffect, useRef  } from 'react'
import images from "./images"
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
const Canvas = ({details}) => {
    const {startIndex,numImages,duration,size,top,left,zIndex}=details; 
    const [currentImage, setCurrentImage] = useState({value : startIndex});
    const canvasRef = useRef(null);

    useGSAP(()=>{
        gsap.to(currentImage,{
            value:details.startIndex + details.numImages-1,
            duration:details.duration,
            ease:"linear",
            repeat:-1,
            onUpdate: () => {
                setCurrentImage({value: Math.round(currentImage.value)});
            },
        })
    })
    useEffect(() => {

    const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d')
    
    const img = new Image()
    img.src = images[currentImage.value]
    
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)
    }
    },[currentImage])
    
  return (
    <canvas ref={canvasRef} style={{width }} id="canvas">
    </canvas>
  
  )
}

export default Canvas