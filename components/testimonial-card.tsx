import { FaQuoteLeft } from "react-icons/fa";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
interface Testimonial {
  id: number
  quote: string
  name: string
  title: string
  image: string
}

interface TestimonialCardProps {
  testimonial: Testimonial
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-appBlack border border-appLightWhite rounded-xl p-6 shadow-lg h-full flex flex-col backface-hidden">
      <div className="mb-4 text-2xl text-gray-300"><FaQuoteLeft/></div>
      <p className="text-sm md:text-base text-gray-300 mb-6 flex-grow">{testimonial.quote}</p>
      <div className="flex items-center mt-auto">
        <div className="relative h-12 w-12 rounded-full overflow-hidden mr-4">
        <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
      <AvatarFallback>{testimonial.name?.split(" ")[0][0]}</AvatarFallback>
    </Avatar>
        </div>
        <div>
          <h4 className="font-medium text-white">{testimonial.name}</h4>
          <p className="text-sm text-gray-400">{testimonial.title}</p>
        </div>
      </div>
    </div>
  )
}