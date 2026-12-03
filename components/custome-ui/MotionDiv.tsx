import React, { ReactNode } from 'react'
import {Variants, motion} from "framer-motion"
// fill: stretch to the remaining height of a flex column parent.
// amount: share of the element that must be visible before it animates in
// (use a small value for sections that can be taller than the screen).
const MotionDiv = ({children,fill=false,amount=0.8}:{children:ReactNode,fill?:boolean,amount?:number}) => {
    const fillClass = fill ? 'flex-1 flex flex-col' : ''
    const divVariants: Variants = {
        offscreen: {
          opacity:0,
          y:100
        },
        onscreen: {
         opacity:1,
         y:0,
         transition: {
          duration: 0.5
        }
    
        }
    }
  return (
    <motion.div
    className={fillClass}
    layout
    initial="offscreen"
    whileInView="onscreen"
    viewport={{ once: true, amount }}

    >
     <motion.div variants={divVariants} className={fillClass}>
        {
        children
        }
    </motion.div>   
    </motion.div>
  )
}

export default MotionDiv