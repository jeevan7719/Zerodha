import React from 'react';

function Award() {
    return (
        <div className='container mt-12'>
            <div className='row'>
                <div className='col-12 sm:col-6 p-12 text-center'>
                    <img 
                        src='/media/images/largestBroker.svg' 
                        className='img-fluid' 
                        alt='Largest broker illustration' 
                    />
                </div>
                <div className='col-12 sm:col-6 p-12 mt-12'>
                    <h1>Largest stock broker in India</h1>
                    <p className='mb-12'>
                        2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:
                    </p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li><p>Futures and Options</p></li>
                                <li><p>Commodity derivatives</p></li>
                                <li><p>Currency derivatives</p></li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li><p>Stocks & IPOs</p></li>
                                <li><p>Direct mutual funds</p></li>
                                <li><p>Bonds and Govt. Securities</p></li>
                            </ul>
                        </div>
                    </div>
                    <img 
                        style={{ width: "90%" }} 
                        className='img-fluid' 
                        src='/media/images/pressLogos.png' 
                        alt='Press logos' 
                    />
                </div>
            </div>
        </div>
    );
}

export default Award;
