import { Heart, User, Users2Icon } from 'lucide-react'
import React from 'react'
import { Button } from 'primereact/button';   
import NavBar from './NavBar';
import '../App.css';


export default function Header() {
    return (
        <div className='fixed top-0 right-0 left-0 z-50 px-6  border-b border-border/50 bg-background/80 backdrop-blur-md h-16' style={{width: "100%"}}>
            
            
            <div className="grid px-8 py-3 align-items-center justify-between">
                <div className="col-md-4 pl-3 flex align-items-center text-black">
                    <span className="mr-2"><Heart /></span>
                    <h2 className="m-0 text-2xl font-semibold">Momentos Perfeitos</h2>
                </div>

                <div className="col-4 justify-center flex">
                    <NavBar/>
                </div>

                <div className="col-md-4 gap-3 pr-3 flex justify-content-end align-items-center">
                    <div className='flex align-items-center'>
                        <Button onClick={''} className='bg-transparent text-black-alpha-90 text-center text-base' > <User className=''/> </Button>
                    </div>
                    <div className='flex align-items-center'>
                        <Button onClick={''} className='bg-transparent text-center  text-black-alpha-90 text-base' ><Heart className='' /> </Button>
                    </div>

                    <div className='flex align-items-center'>
                        <Button onClick={''} className='bg-app-primary font-main text-black' >Login</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
