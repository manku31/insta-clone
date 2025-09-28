import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { Story } from '@/types/Story';

interface StoryThumbnailProps {
  story: Story;
  onPress: () => void;
  viewed?: boolean;
}

export default function StoryThumbnail({ story, onPress, viewed = false }: StoryThumbnailProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.thumbnailContainer}>
        {!viewed && (
          <LinearGradient
            colors={['#ff8a00', '#e52e71', '#833ab4']}
            style={styles.gradientBorder}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.innerBorder} />
          </LinearGradient>
        )}
        <View style={[styles.imageContainer, viewed && styles.viewedBorder]}>
          <Image source={{ uri: story.user.avatar }} style={styles.avatar} />
        </View>
      </View>
      <Text style={styles.username} numberOfLines={1}>
        {story.user.username}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginRight: 16,
    width: 70,
  },
  thumbnailContainer: {
    position: 'relative',
    marginBottom: 8,
  },
  gradientBorder: {
    width: 70,
    height: 70,
    borderRadius: 35,
    padding: 3,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  innerBorder: {
    flex: 1,
    borderRadius: 32,
    backgroundColor: '#fff',
  },
  imageContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    padding: 2,
    backgroundColor: '#fff',
    margin: 3,
  },
  viewedBorder: {
    backgroundColor: '#dbdbdb',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
  },
  username: {
    fontSize: 12,
    color: '#262626',
    textAlign: 'center',
  },
});