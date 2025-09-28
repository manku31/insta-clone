export interface User {
  id: string;
  username: string;
  avatar: string;
}

export interface Story {
  id: string;
  user: User;
  image: string;
  timestamp: string;
}