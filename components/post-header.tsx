import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Post } from "@/interfaces/post";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";

export default function PostHeader({ title, coverImage, date, author, readingTime }: Omit<Post, 'slug' | 'content' | 'excerpt' | 'ogImage'>) {
  return (
    <div className={`max-w-7xl  px-4 mx-auto mb-8 ${!coverImage ? 'pt-20 md:pt-28' : ''}`}>
      
      {coverImage && (
        // make the image full-bleed while keeping surrounding content centered
        <div className="mb-8 md:mb-16 -mx-5 md:mx-0">
          <div className="relative w-screen left-1/2 right-1/2 -translate-x-1/2 h-[44vh] md:h-[60vh]">
            <Image
              src={coverImage}
              alt={`Cover Image for ${title}`}
              fill
              className="object-cover"
            />
            {/* gradient mask overlay: fades image to transparent toward the top */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-white to-transparent" aria-hidden="true" />
          </div>
        </div>
      )}
      <h1 className={`text-4xl font-bold tracking-tighter leading-tight md:leading-none mb-6 text-center md:text-left ${coverImage ? 'mt-8' : ''}`}>
        {title}
      </h1>

      {/* single-line meta: author (avatar + name), date (icon + text), reading time (icon + text) */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 md:gap-8 text-lg">
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarImage src={author.picture} alt={author.name} />
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="font-medium">{author.name}</div>
          </div>

          <div className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
            <Calendar className="w-5 h-5" />
            <time dateTime={date}>{date}</time>
          </div>

          <div className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
            <Clock className="w-5 h-5" />
            <span>{readingTime.text}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
