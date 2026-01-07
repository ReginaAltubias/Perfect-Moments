import React from 'react';
import { HeartIcon, MapPin, Star } from 'lucide-react';

const CardFeatures = ({
  image = '',
  title = ' ',
  category = '',
  location = '',
  rating = '',
  reviewsCount = '',
  priceFrom = '',
  profileUrl = '#'
}) => {
  return (
    <div className="w-17rem bg-white rounded-xl shadow overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group">
      <div className="relative">
        <img src={image} alt={title} className="w-full h-40 object-cover" />
        <span className='flex justify-center items-center absolute top-3 right-3 text-black bg-app-primary rounded-full p-1'><HeartIcon className="h-6 w-6" /></span>
        
      </div>

      <div className="p-4">

        <span className="text-[12px] font-semibold text-white mb-2 px-2  text-center  rounded-lg  bg-app-primary">{category}</span>
        <h3 className="text-md font-semibold mb-1 text-black">{title}</h3>
       
       
        <div className="flex items-center text-sm text-black-alpha-50 mb-2">
          <MapPin className="h-4 " />
          <span>{location}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(Number(rating) || 0)
                        ? 'fill-app-primary  text-app-primary'
                        : 'text-black-alpha-50'
                    }`}
                  />
                ))}
                <span className="ml-2 font-semibold text-sm text-black-alpha-70">{rating}</span>
              </div>

              <span className="text-gray-400 text-sm">({reviewsCount} reviews)</span>
            </div>

            <div className="text-right">
              <div className="text-sm text-black">From</div>
              <div className="font-semibold text-black">£{priceFrom}</div>
            </div>
          </div>

         
        </div>

        <a
          href={profileUrl}
          className="mt-2 inline-block w-full text-center py-2 rounded-lg border border-black-alpha-40 text-black-alpha-70 text-sm font-medium hover:bg-black-alpha-10 hover:border-app-primary hover:text-white  bg-white"
        >
          View Profile
        </a>
      </div>
    </div>
  );
};

export default CardFeatures;    