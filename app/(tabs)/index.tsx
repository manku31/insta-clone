import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Modal,
  StatusBar,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import StoryThumbnail from '@/components/StoryThumbnail';
import StoryViewer from '@/components/StoryViewer';
import PostItem from '@/components/PostItem';
import type { Story } from '@/types/Story';
import type { Post } from '@/types/Post';
import storiesData from '@/data/stories.json';
import postsData from '@/data/posts.json';
import { filterActiveStories } from '@/utils/storyExpiration';

export default function HomeScreen() {
  const [stories, setStories] = useState<Story[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewedStories, setViewedStories] = useState<Set<string>>(new Set());
  const [storyViewerVisible, setStoryViewerVisible] = useState(false);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

  useEffect(() => {
    // Simulate loading stories and posts
    setTimeout(() => {
      // For demo purposes, show all stories (you can uncomment the line below to enable expiration)
      // const activeStories = filterActiveStories(storiesData as Story[]);
      setStories(storiesData as Story[]);
      setPosts(postsData as Post[]);
      setLoading(false);
    }, 1000);

    // Uncomment below to enable story expiration checking
    // const interval = setInterval(() => {
    //   const activeStories = filterActiveStories(storiesData as Story[]);
    //   setStories(activeStories);
    // }, 60000); // Check every minute
    // return () => clearInterval(interval);
  }, []);

  const handleStoryPress = (index: number) => {
    setCurrentStoryIndex(index);
    setStoryViewerVisible(true);
  };

  const handleStoryClose = () => {
    setStoryViewerVisible(false);
  };

  const handleStoryChange = (index: number) => {
    const storyId = stories[index]?.id;
    if (storyId) {
      setViewedStories((prev) => new Set(prev).add(storyId));
    }
  };

  const renderPost = ({ item }: { item: Post }) => <PostItem post={item} />;

  const ListHeaderComponent = () => (
    <View>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Stories</Text>
      </View>

      {stories.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.storiesContainer}
        >
          {stories.map((story, index) => (
            <StoryThumbnail
              key={story.id}
              story={story}
              viewed={viewedStories.has(story.id)}
              onPress={() => handleStoryPress(index)}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.noStoriesContainer}>
          <Text style={styles.noStoriesText}>No active stories</Text>
          <Text style={styles.noStoriesSubtext}>
            Stories disappear after 24 hours
          </Text>
        </View>
      )}

      <View style={styles.feedHeader}>
        <Text style={styles.feedTitle}>Feed</Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#262626" />
          <Text style={styles.loadingText}>Loading stories...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={ListHeaderComponent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.feedContainer}
      />

      <Modal
        visible={storyViewerVisible}
        animationType="fade"
        presentationStyle="fullScreen"
      >
        {storyViewerVisible && (
          <StoryViewer
            stories={stories}
            initialIndex={currentStoryIndex}
            onClose={handleStoryClose}
            onStoryChange={handleStoryChange}
          />
        )}
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#262626',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#dbdbdb',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#262626',
  },
  storiesContainer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  noStoriesContainer: {
    paddingHorizontal: 16,
    paddingVertical: 40,
    alignItems: 'center',
  },
  noStoriesText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#262626',
    marginBottom: 4,
  },
  noStoriesSubtext: {
    fontSize: 14,
    color: '#8e8e8e',
  },
  feedHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#dbdbdb',
  },
  feedTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#262626',
  },
  feedContainer: {
    paddingBottom: 20,
  },
});
