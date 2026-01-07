import React from 'react'
import Header from '../components/Header.jsx'
import Carrousel from '../components/Carrousel.jsx'
import CardFeatures from '../components/CardFeatures.jsx'
import TestimonialsCarousel from '../components/TestimonialsCarousel.jsx'
import { Card } from 'primereact/card';
import { ArrowRight, Brush, Building2, Camera, ChefHat, Lightbulb, Music4, Smile, Trophy, TvMinimal } from 'lucide-react';
import { Button } from 'primereact/button'

export default function HomePage() {
  return (
    <div className="flex flex-col ">
      <div>  <Header /></div>
      <div className='mt-7'><Carrousel /></div>


      {/*Categorias */}
      <section className='flex justify-center items-center bg-[#F4F1EB] w-full py-20'>
        <div className=' flex flex-col gap-10 w-full'>
          <div className='flex flex-col max-w-6xl mx-auto px-4 gap-8 items-center mb-10'>
            <header className='text-center'>
              <h2 className='text-black font-bold text-3xl md:text-5xl mb-4'>Explore Our Categories</h2>
              <p className='text-neutral-600 text-lg md:text-xl'>Find perfect suppliers for every aspect of your event, from venues to entertainment</p>
            </header>
          </div>

          <div className="grid grid-cols-3 gap-3 w-full max-w-6xl mx-auto px-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 justify-content-center">
            <Card className='rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group w-20rem ' style={{ borderRadius: '13px' }}>
              <div className='flex justify-center items-center flex-col p-4'>

                <span className='relative flex justify-center items-center mb-3'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e9c9763b] opacity-75'></span>
                  <span className='relative inline-flex rounded-full justify-center items-center bg-[#e9c9763b] w-auto h-auto px-3 py-3'>
                    <Building2 className='text-xl text-app-primary font-bold' />
                  </span>
                </span>
                <h3 className='text-black font-semibold text-lg mb-2 group-hover:text-yellow-500 transition-colors text-center'>Venues / Halls</h3>
                <p className='text-neutral-600 text-center  text-sm'>Perfect space for any celebration.</p>
              </div>
            </Card>

            <Card className='rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group w-20rem ' style={{ borderRadius: '13px' }}>
              <div className='flex justify-center items-center flex-col p-4'>


                <span className='relative flex justify-center items-center mb-3'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e9c9763b] opacity-75'></span>
                  <span className='relative inline-flex rounded-full justify-center items-center bg-[#e9c9763b] w-auto h-auto px-3 py-3'>
                    <ChefHat className='text-xl text-app-primary font-bold' />
                  </span>
                </span>
                <h3 className='text-black font-semibold text-lg mb-2 group-hover:text-yellow-500 transition-colors text-center'>Catering / Gastronomy</h3>
                <p className='text-neutral-600 text-center  text-sm'>Exceptional culinary experiences.</p>
              </div>
            </Card>

            <Card className='rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group w-20rem ' style={{ borderRadius: '13px' }}>
              <div className='flex justify-center items-center flex-col p-4'>
                <span className='relative flex justify-center items-center mb-3'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e9c9763b] opacity-75'></span>
                  <span className='relative inline-flex rounded-full justify-center items-center bg-[#e9c9763b] w-auto h-auto px-3 py-3'>
                    <Camera className='text-xl text-app-primary font-bold' />
                  </span>
                </span>

                <h3 className='text-black font-semibold text-lg mb-2 group-hover:text-yellow-500 transition-colors text-center'>Photographers / Video</h3>
                <p className='text-neutral-600 text-center  text-sm'>Capture unforgettable moments.</p>
              </div>
            </Card>

            <Card className='rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group w-20rem ' style={{ borderRadius: '13px' }}>
              <div className='flex justify-center items-center flex-col p-4'>
                <span className='relative flex justify-center items-center mb-3'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e9c9763b] opacity-75'></span>
                  <span className='relative inline-flex rounded-full justify-center items-center bg-[#e9c9763b] w-auto h-auto px-3 py-3'>
                    <Music4 className='text-xl text-app-primary font-bold' />
                  </span>
                </span>

                <h3 className='text-black font-semibold text-lg mb-2 group-hover:text-yellow-500 transition-colors text-center'>DJs / Bands / Sound</h3>
                <p className='text-neutral-600 text-center  text-sm'>Professional sound and entertainment.</p>
              </div>
            </Card>

            <Card className='rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group w-20rem ' style={{ borderRadius: '13px' }}>
              <div className='flex justify-center items-center flex-col p-4'>
                <span className='relative flex justify-center items-center mb-3'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e9c9763b] opacity-75'></span>
                  <span className='relative inline-flex rounded-full justify-center items-center bg-[#e9c9763b] w-auto h-auto px-3 py-3'>
                    <Brush className='text-xl text-app-primary font-bold' />
                  </span>
                </span>

                <h3 className='text-black font-semibold text-lg mb-2 group-hover:text-yellow-500 transition-colors text-center'>Decorators</h3>
                <p className='text-neutral-600 text-center  text-sm'>Transforming spaces with style.</p>
              </div>
            </Card>

            <Card className='rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group w-20rem ' style={{ borderRadius: '13px' }}>
              <div className='flex justify-center items-center flex-col p-4'>
                <span className='relative flex justify-center items-center mb-3'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e9c9763b] opacity-75'></span>
                  <span className='relative inline-flex rounded-full justify-center items-center bg-[#e9c9763b] w-auto h-auto px-3 py-3'>
                    <Lightbulb className='text-xl text-app-primary font-bold' />
                  </span>
                </span>


                <h3 className='text-black font-semibold text-lg mb-2 group-hover:text-yellow-500 transition-colors text-center'>Lighting / Structures</h3>
                <p className='text-neutral-600 text-center  text-sm'>Technical setup and atmospheric lighting.</p>
              </div>
            </Card>

            <Card className='rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group w-20rem ' style={{ borderRadius: '13px' }}>
              <div className='flex justify-center items-center flex-col p-4'>
                <span className='relative flex justify-center items-center mb-3'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e9c9763b] opacity-75'></span>
                  <span className='relative inline-flex rounded-full justify-center items-center bg-[#e9c9763b] w-auto h-auto px-3 py-3'>
                    <Trophy className='text-xl text-app-primary font-bold' />
                  </span>
                </span>

                <h3 className='text-black font-semibold text-lg mb-2 group-hover:text-yellow-500 transition-colors text-center'>Corporate Event Companies</h3>
                <p className='text-neutral-600 text-center  text-sm'>Full service for professional events.</p>
              </div>
            </Card>

            <Card className='rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group w-20rem ' style={{ borderRadius: '13px' }}>
              <div className='flex justify-center items-center flex-col p-4'>
                <span className='relative flex justify-center items-center mb-3'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e9c9763b] opacity-75'></span>
                  <span className='relative inline-flex rounded-full justify-center items-center bg-[#e9c9763b] w-auto h-auto px-3 py-3'>
                    <Smile className='text-xl text-app-primary font-bold' />
                  </span>
                </span>

                <h3 className='text-black font-semibold text-lg mb-2 group-hover:text-yellow-500 transition-colors text-center'>Dresses</h3>
                <p className='text-neutral-600 text-center  text-sm'>Dresses.</p>
              </div>
            </Card>

            <Card className='rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group w-20rem' style={{ borderRadius: '13px' }}>
              <div className='flex justify-center items-center flex-col p-4'>
                <span className='relative flex justify-center items-center mb-3'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e9c9763b] opacity-75'></span>
                  <span className='relative inline-flex rounded-full justify-center items-center bg-[#e9c9763b] w-auto h-auto px-3 py-3'>
                   <TvMinimal className='text-xl text-app-primary font-bold' />
                  </span>
                </span>
               
                <h3 className='text-black font-semibold text-lg mb-2 group-hover:text-yellow-500 transition-colors text-center'>Technology / Streaming</h3>
                <p className='text-neutral-600 text-center  text-sm'>Virtual and hybrid event solutions.</p>
              </div>
            </Card>
          </div>

        </div>
      </section>

      {/*Features Section */}

      <div className='flex flex-col gap-10 w-full mt-20 items-center justify-center'>
        <div className='flex flex-col max-w-6xl mx-auto px-4 gap-8 items-center mb-10'>
          <header className='text-center'>
            <h2 className='text-black font-bold text-3xl md:text-5xl mb-4'>Featured Suppliers</h2>
            <p className='text-neutral-600 text-lg md:text-xl'>Discover our top-rated suppliers trusted by thousands of event planners.</p>
          </header>
        </div>


        <div className="grid grid-cols-3 gap-4 w-full max-w-6xl mx-auto px-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 justify-content-center mt-10 mb-20">
          <CardFeatures
            image='/public/venus2.avif'
            title='Atlantic Shore Venue'
            category='Venues / Halls'
            location='Lisbon, Portugal'
            rating='4.8'
            reviewsCount='154'
            priceFrom='4,500'
            badge={null}
            profileUrl='#'
          />

          <CardFeatures
            image='/public/gatronomy1.avif'
            title='Gourmet Tastes Catering'
            category='Catering / Gastronomy'
            location='Lisbon, Portugal'
            rating='4.8'
            reviewsCount='154'
            priceFrom='4,500'
            badge={null}
            profileUrl='#' />


          <CardFeatures
            image='/public/photo.jpg'
            title='Venue Name'
            category='Venues / Halls'
            location='Lisbon, Portugal'
            rating='4.8'
            reviewsCount='154'
            priceFrom='4,500'
            badge={null}
            profileUrl='#' />



          <CardFeatures
            image='/public/djs.jpg'
            title='DJ & Band Services'
            category='DJs / Bands / Sound'
            location='Lisbon, Portugal'
            rating='4.8'
            reviewsCount='154'
            priceFrom='4,500'
            badge={null}
            profileUrl='#' />

          <CardFeatures
            image='/public/venuas.jpg'
            title='Elegant Events Decor'
            category='Decorator'
            location='Lisbon, Portugal'
            rating='4.8'
            reviewsCount='154'
            priceFrom='4,500'
            badge={null}
            profileUrl='#' />


          <CardFeatures
            image='/public/vestido.jpg'
            title='Wedding Dresses'
            category='Dresses'
            location='Lisbon, Portugal'
            rating='4.8'
            reviewsCount='154'
            priceFrom='4,500'
            badge={null}
            profileUrl='#' />

        </div>

        <div className=' mb-10'>
          <Button className=' bg-app-primary px-3 py-2 flex gap-2 justify-center items-center text-white font-bold rounded-lg hover:bg-yellow-500 hover:text-black transition-colors border-none '>
            <p> View All Suppliers</p> <ArrowRight />
          </Button>
        </div>

      </div>

      {/*What Our Clients Say*/}

      <section className='flex justify-center items-center bg-[#F4F1EB] w-full py-20'>
        <div className='flex flex-col gap-12 w-full mt-10'>
          <div className='flex flex-col max-w-6xl mx-auto px-4 gap-8 items-center mb-10'>
            <header className='text-center'>
              <h2 className='text-black font-bold text-3xl md:text-5xl mb-4'>What Our Clients Say</h2>
              <p className='text-neutral-600 text-lg md:text-xl'>Trusted by thousands of event planners and organizers worldwide.</p>
            </header>
          </div>

          {/* Testimonials Carousel */}
          <div className='max-w-6xl mx-auto px-4 w-full'>
            <TestimonialsCarousel />
          </div>

          {/* Statistics */}
          <div className='grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto px-4 w-full pt-8 justify-content-around'>
            <div className='text-center'>
              <h3 className='text-4xl md:text-5xl font-bold text-app-primary mb-2'>5000+</h3>
              <p className='text-neutral-600 text-sm'>Casais Felizes</p>
            </div>
            <div className='text-center'>
              <h3 className='text-4xl md:text-5xl font-bold  text-app-primary mb-2'>800+</h3>
              <p className='text-neutral-600 text-sm'>Fornecedores</p>
            </div>
            <div className='text-center'>
              <h3 className='text-4xl md:text-5xl font-bold  text-app-primary mb-2'>4.9★</h3>
              <p className='text-neutral-600 text-sm'>Avaliação Média</p>
            </div>
            <div className='text-center'>
              <h3 className='text-4xl md:text-5xl font-bold text-app-primary mb-2'>100%</h3>
              <p className='text-neutral-600 text-sm'>Satisfação</p>
            </div>
          </div>
        </div>
      </section>


    </div>
  )
}
