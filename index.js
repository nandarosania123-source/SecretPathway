Sure, here's the content for the file `/landing-page/src/index.js`:

import React from 'react';
import ReactDOM from 'react-dom';
import Header from './components/Header/Navbar';
import Hero from './components/Header/Hero';
import Benefits from './components/MainContent/Benefits';
import Features from './components/MainContent/Features';
import LeadMagnet from './components/MainContent/LeadMagnet';
import SoftSell from './components/MainContent/SoftSell';
import Footer from './components/Footer/Footer';
import './styles/main.css';

const App = () => {
    return (
        <div>
            <Header />
            <Hero />
            <Benefits />
            <Features />
            <LeadMagnet />
            <SoftSell />
            <Footer />
        </div>
    );
};

ReactDOM.render(<App />, document.getElementById('root'));