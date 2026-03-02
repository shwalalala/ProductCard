import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import AppCard from './AppCard';
import figurine from './images/figurine.jpg';
import MoreApp from './MoreApp';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <AppCard
    pName="Frieren Figurine"
    imgSrc={figurine}
    price="5,000.00"/>
    
    <AppCard
    pName="Frieren Figurine"
    imgSrc={figurine}
    price="5,000.00"/>
    <AppCard
    pName="Frieren Figurine"
    imgSrc={figurine}
    price="5,000.00"/> */}
    <MoreApp />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
