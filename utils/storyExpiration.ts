import type { Story } from '@/types/Story';

// Stories expire after 24 hours
const STORY_EXPIRATION_TIME = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

export const isStoryExpired = (story: Story): boolean => {
  const now = new Date().getTime();
  const storyTime = new Date(story.timestamp).getTime();
  return (now - storyTime) > STORY_EXPIRATION_TIME;
};

export const filterActiveStories = (stories: Story[]): Story[] => {
  return stories.filter(story => !isStoryExpired(story));
};

export const getTimeUntilExpiration = (story: Story): number => {
  const now = new Date().getTime();
  const storyTime = new Date(story.timestamp).getTime();
  const expirationTime = storyTime + STORY_EXPIRATION_TIME;
  return Math.max(0, expirationTime - now);
};

export const formatTimeRemaining = (milliseconds: number): string => {
  const hours = Math.floor(milliseconds / (1000 * 60 * 60));
  const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};