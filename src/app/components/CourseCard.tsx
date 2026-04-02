import { Star, FileText, Video, BarChart3 } from 'lucide-react';

interface CourseCardProps {
  id: string;
  title: string;
  instructor: string;
  rating: number;
  reviews: number;
  price: number;
  image: string;
  pyqs: number;
  videos: number;
  charts: number;
  category: string;
}

export function CourseCard({
  title,
  instructor,
  rating,
  reviews,
  price,
  image,
  pyqs,
  videos,
  charts,
  category
}: CourseCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer">
      {/* Course Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 right-3 bg-purple-600 text-white px-3 py-1 rounded-full text-sm">
          {category}
        </span>
      </div>

      {/* Course Content */}
      <div className="p-4">
        <h3 className="text-lg mb-2 line-clamp-2 min-h-[3.5rem]">
          {title}
        </h3>
        <p className="text-gray-600 text-sm mb-3">{instructor}</p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-amber-500 flex items-center gap-1">
            {rating}
            <Star className="w-4 h-4 fill-current" />
          </span>
          <span className="text-gray-500 text-sm">({reviews.toLocaleString()})</span>
        </div>

        {/* Subcategories */}
        <div className="grid grid-cols-3 gap-2 mb-4 pb-4 border-b border-gray-200">
          <div className="flex flex-col items-center p-2 bg-blue-50 rounded-lg">
            <FileText className="w-5 h-5 text-blue-600 mb-1" />
            <span className="text-xs text-gray-600">PYQs</span>
            <span className="text-sm">{pyqs}</span>
          </div>
          <div className="flex flex-col items-center p-2 bg-green-50 rounded-lg">
            <Video className="w-5 h-5 text-green-600 mb-1" />
            <span className="text-xs text-gray-600">Videos</span>
            <span className="text-sm">{videos}</span>
          </div>
          <div className="flex flex-col items-center p-2 bg-purple-50 rounded-lg">
            <BarChart3 className="w-5 h-5 text-purple-600 mb-1" />
            <span className="text-xs text-gray-600">Charts</span>
            <span className="text-sm">{charts}</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-2xl">₹{price}</span>
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
}