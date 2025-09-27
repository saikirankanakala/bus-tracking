import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PostProps {
  author: string;
  authorAvatar: string;
  timeAgo: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
}

export function Post({ 
  author, 
  authorAvatar, 
  timeAgo, 
  content, 
  image, 
  likes, 
  comments,
  isLiked = false,
  isBookmarked = false 
}: PostProps) {
  return (
    <article className="bg-card border-b border-border">
      {/* Post Header */}
      <div className="flex items-center justify-between p-4 pb-2">
        <div className="flex items-center gap-3">
          <ImageWithFallback
            src={authorAvatar}
            alt={author}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-medium">{author}</h3>
            <p className="text-muted-foreground text-sm">{timeAgo}</p>
          </div>
        </div>
        <button className="p-2 hover:bg-accent rounded-full transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3">
        <p className="mb-3">{content}</p>
        {image && (
          <ImageWithFallback
            src={image}
            alt="Post content"
            className="w-full rounded-lg object-cover max-h-80"
          />
        )}
      </div>

      {/* Post Actions */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-border">
        <div className="flex items-center gap-6">
          <button className={`flex items-center gap-2 transition-colors ${isLiked ? 'text-red-500' : 'hover:text-red-500'}`}>
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            <span className="text-sm">{likes}</span>
          </button>
          <button className="flex items-center gap-2 hover:text-blue-500 transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm">{comments}</span>
          </button>
          <button className="hover:text-green-500 transition-colors">
            <Share className="w-5 h-5" />
          </button>
        </div>
        <button className={`transition-colors ${isBookmarked ? 'text-yellow-500' : 'hover:text-yellow-500'}`}>
          <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
        </button>
      </div>
    </article>
  );
}