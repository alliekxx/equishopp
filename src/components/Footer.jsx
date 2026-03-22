import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return(
        <footer className='bg-gray'>
            <div className='container mx-auto'>
                <div className='text-center md:'>
                    <p className='text-sm'></p>
                    <p className='text-sm'></p>
                </div>
                <div className='text-center'>
                    <p className='text-sm'>
                        <a href="tel:+793293934" className='text-blue-400 hover text-blue-500'>
                            +7 (222) 333-33-11
                        </a>
                    </p>
                    <p className='text-sm'>
                        <a href="mail" className='text-blue-400 hover text-blue-500'>
                            poni@mail.ru
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    )
}