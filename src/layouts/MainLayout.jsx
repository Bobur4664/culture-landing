import React from 'react';
import Header from '../components/Header';
import Footer from '../sections/Footer'; 
import ScrollProgress from '../components/ScrollProgress';
import BackToTop from '../components/BackToTop';
export default function MainLayout({ children }) { return <><ScrollProgress /><Header /><main>{children}</main><Footer /><BackToTop /></> }
