import { Post } from "./Post";

const mockPosts = [
  {
    id: 1,
    author: "Alex Chen",
    authorAvatar: "https://images.unsplash.com/photo-1704726135027-9c6f034cfa41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcHJvZmlsZSUyMGF2YXRhcnxlbnwxfHx8fDE3NTc2ODU0MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    timeAgo: "2h",
    content: "Just captured this amazing street scene during my morning walk. The way the light hits the buildings is absolutely stunning! 📸",
    image: "https://images.unsplash.com/photo-1708352012139-cc209d6f479e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc3RyZWV0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzU3NzA3MTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 42,
    comments: 8,
    isLiked: true,
    isBookmarked: false
  },
  {
    id: 2,
    author: "Maria Santos",
    authorAvatar: "https://images.unsplash.com/photo-1618338279186-faccabd0411b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMHBvc3QlMjBjb250ZW50fGVufDF8fHx8MTc1Nzc3MTc4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    timeAgo: "5h",
    content: "Working on a new design project today. Sometimes the best ideas come when you least expect them. What's inspiring you this week?",
    likes: 156,
    comments: 23,
    isLiked: false,
    isBookmarked: true
  },
  {
    id: 3,
    author: "David Kim",
    authorAvatar: "https://images.unsplash.com/photo-1704726135027-9c6f034cfa41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcHJvZmlsZSUyMGF2YXRhcnxlbnwxfHx8fDE3NTc2ODU0MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    timeAgo: "1d",
    content: "Excited to share that our team just launched a new feature! It's been months of hard work, but seeing users love it makes it all worth it. 🚀",
    likes: 89,
    comments: 15,
    isLiked: false,
    isBookmarked: false
  }
];

export function Feed() {
  return (
    <div className="pb-20">
      {mockPosts.map((post) => (
        <Post
          key={post.id}
          author={post.author}
          authorAvatar={post.authorAvatar}
          timeAgo={post.timeAgo}
          content={post.content}
          image={post.image}
          likes={post.likes}
          comments={post.comments}
          isLiked={post.isLiked}
          isBookmarked={post.isBookmarked}
        />
      ))}
    </div>
  );
}