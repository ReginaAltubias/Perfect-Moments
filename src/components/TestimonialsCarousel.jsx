import { Carousel } from 'primereact/carousel';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import { Star } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        stars: 5,
        text: '"Encontrar todos os fornecedores de alta qualidade num só lugar poupou-nos stress. A plataforma é elegante e super intuitiva!"',
        name: 'Joana e Miguel A.',
        event: 'Casamento Clássico | Setubal'
    },
    {
        id: 2,
        stars: 5,
        text: '"Os filtros de pesquisa quadraram-nos a encontrar o local perfeito em tempo recorde e dentro do nosso orçamento. Recomendo a todos os noivos!"',
        name: 'Sara V.',
        event: 'Festa de Aniversário de Luxo | Lisboa'
    },
    {
        id: 3,
        stars: 5,
        text: '"Adorei a seção de Fornecedores em Destaque. Contratei a minha fotógrafa favorita graças a esta plataforma."',
        name: 'André L. e Rita F.',
        event: 'Mini Wedding | Porto'
    },
    {
        id:4,
        stars: 3,
        text: '"Adorei a seção de Fornecedores em Destaque. Contratei a minha fotógrafa favorita graças a esta plataforma."',
        name: 'Luís L. e Rosa F.',
        event: 'Mini Wedding | Porto'
    },
    {
        id:5,
        stars: 4,
        text: '"Adorei a seção de Fornecedores em Destaque. Contratei a minha fotógrafa favorita graças a esta plataforma."',
        name: 'Luís Mateus. e Rosa Fernandes.',
        event: 'Mini Wedding | Porto'
    },
    {
        id:6,
        stars: 5,
        text: '"Adorei a seção de Fornecedores em Destaque. Contratei a minha fotógrafa favorita graças a esta plataforma."',
        name: 'Luís Mateus. e EduardaFernandes.',
        event: 'Mini Wedding | Porto'
    },
];

const TestimonialCard = ({ testimonial }) => {
    return (
        <div className="bg-white rounded-lg shadow-lg p-5 h-full flex flex-col justify-between">
            {/* Stars */}
            <div className="flex gap-1 mb-4">
                {Array(testimonial.stars).fill(0).map((_, i) => (
                    <Star
                        key={i}
                        size={18}
                        className="fill-yellow-400 text-yellow-400"
                    />
                ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-neutral-700 text-sm italic mb-6 flex-grow">
                {testimonial.text}
            </p>

            {/* Name and Event */}
            <div>
                <p className="font-semibold text-neutral-900 mb-1">
                    {testimonial.name}
                </p>
                <p className="text-xs text-neutral-600">
                    {testimonial.event}
                </p>
            </div>
        </div>
    );
};

const TestimonialsCarousel = () => {
    const itemTemplate = (item) => {
        return (
            <div className="px-2">
                <TestimonialCard testimonial={item} />
            </div>
        );
    };

    return (
        <div className="w-full">
            <Carousel
                value={testimonials}
                itemTemplate={itemTemplate}
                numVisible={3}
                numScroll={1}
                circular
                autoplayInterval={5000}
                className="w-full"
                responsiveOptions={[
                    {
                        breakpoint: '1400px',
                        numVisible: 3,
                        numScroll: 1
                    },
                    {
                        breakpoint: '1199px',
                        numVisible: 2,
                        numScroll: 1
                    },
                    {
                        breakpoint: '767px',
                        numVisible: 1,
                        numScroll: 1
                    }
                ]}
            />
        </div>
    );
};

export default TestimonialsCarousel;
