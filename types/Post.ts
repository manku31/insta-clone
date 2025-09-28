export interface User {
  id: string;
  username: string;
  avatar: string;
}

export interface Post {
  id: string;
  type: 'post' | 'short';
  user: User;
  image?: string;
  video?: string;
  caption: string;
  likes: number;
  timestamp: string;
}