import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import React from 'react'
import { useRef } from 'react';

gsap.registerPlugin(useGSAP);


const Loader = ({ onComplete }) => {

    const first = useRef();
    const second = useRef();
    const opcity = useRef();

    useGSAP(()=>{
          const tl = gsap.timeline({
      defaults: { ease: "expo.inOut" },
      onComplete: () => {
        // ✅ Hide loader and notify parent
        gsap.to(opcity.current, {
          duration:0,
          onComplete: onComplete, // notify App that loader is done
        });
      },
    });

        tl.to(first.current,{
            duration:2,
            height:0,
            ease:"expo.inOut"           
        },"=1")
        tl.to(second.current,{
            duration:2,
            height:"100%",
            ease:"expo.inOut"           
        },"=-2.2")
    },[])


  return (
    <div style={{height:"100vh",width:"100%"}}>
      <div ref={first} style={{height:"100%",width:"100%",backgroundColor:"#8E9B77",position:"relative"}}>
      <div ref={second} style={{height:"0%",width:"100%",position:"absolute",zIndex:"",bottom:"0", backgroundColor:"#DFECC6"}}></div></div>
      <div ref={opcity}>
      </div>
    </div>
  )
}

export default Loader
