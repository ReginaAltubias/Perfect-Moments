import { Carousel } from 'primereact/carousel';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';

import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";

import { ArrowRight, Search } from 'lucide-react';

const images = [
    {
        id: 1,
        src: '/public/slide-1.jpg',
        alt: 'Imagem 1'
    },
    {
        id: 2,
        src: '/public/slide-2.jpg',
        alt: 'Imagem 2'
    },
    {
        id: 3,
        src: '/public/slide-3.jpg',
        alt: 'Imagem 3'
    }
];

const imageTemplate = (item) => {
    return (
        <div className="carousel-item">
            <img
                src={item.src}
                alt={item.alt}
                style={{
                    width: '100%',
                    height: '',
                    objectFit: 'cover',
                }}
            />
        </div>
    );
};

const HOME_HERO_CONTENT = {
    title: "Planeje qualquer evento com os melhores fornecedores.",
    searchPlaceholder: "Search venues, catering, photographers, DJs, decorators, and much more",
    ctaButton: "Start Planning",
    ctaUrl: "./supplier-listing.html",
};


const Carrousel = () => {
    return (
        <div style={{ position: 'relative' }}>
            {/* Carousel */}
            <Carousel
                value={images}
                itemTemplate={imageTemplate}
                numVisible={1}
                numScroll={1}
                circular
                autoplayInterval={3000}
            />

            {/* Texto fixo sobreposto */}
            <div
                className='flex flex-col gap-25 w-full  items-center justify-center px-9'
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 10,
                    textAlign: 'center',
                    color: '#09090b'
                }}
            >
                <div className='w-full px-[200px] gap-4 flex flex-col justify-center items-center '>
                    <h2 className='text-white font-family text-[62.75px] line-height-2  font-bold '>
                        {HOME_HERO_CONTENT.title}
                    </h2>
                    <div className='flex justify-center items-center'>
                        <a
                            href={HOME_HERO_CONTENT.ctaUrl}
                            className=' bg-app-primary text-primary flex  gap-3 w-12rem items-center   text-base font-bold px-2 justify-center text-center rounded-xl py-3  '

                        >
                            <p>{HOME_HERO_CONTENT.ctaButton} </p><ArrowRight />
                        </a>
                    </div>

                </div>




                <IconField iconPosition="left" className="w-full flex justify-center">
                    <div className="w-full max-w-[900px]">
                        <div className="bg-white border border-amber-200 rounded-2xl shadow-md px-4 py-2 flex items-center">
                            <div className="flex items-center justify-center text-gray-400">
                                <Search className='text-gray-400'/>
                            </div>

                            <InputText
                                placeholder="Search venues, catering, photographers, DJs, decorators, and much more"
                                className="flex-1 bg-transparent focus:border-0 border-none focus:ring-0 ml-4 text-gray-700"
                            />

                            <button
                                type="button"
                                aria-label="Buscar"
                                className="ml-4 bg-app-primary text-white rounded-full px-5 py-2 flex items-center gap-2"
                                style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.08)' }}
                            >
                                <span className="font-semibold">Search</span>
                            </button>
                        </div>
                    </div>
                </IconField>
            </div>
        </div>
    );
};

export default Carrousel;
