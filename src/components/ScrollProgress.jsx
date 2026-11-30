import React from 'react';
import {useScroll,useTransform,motion} from 'framer-motion';
export default function ScrollProgress(){const {scrollYProgress}=useScroll();const scaleX=useTransform(scrollYProgress,[0,1],[0,1]);return <motion.div className="fixed inset-x-0 top-0 z-[100] h-px origin-left bg-gold" style={{scaleX}}/>}
