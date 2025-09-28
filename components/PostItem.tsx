import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react-native';
import type { Post } from '@/types/Post';

interface PostItemProps {
  post: Post;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function PostItem({ post }: PostItemProps) {
  const formatLikes = (likes: number) => {
    if (likes >= 1000) {
      return `${(likes / 1000).toFixed(1)}k`;
    }
    return likes.toString();
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - postTime.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'now';
    if (diffInHours < 24) return `${diffInHours}h`;
    return `${Math.floor(diffInHours / 24)}d`;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Image source={{ uri: post.user.avatar }} style={styles.avatar} />
          <Text style={styles.username}>{post.user.username}</Text>
          <Text style={styles.timestamp}>• {getTimeAgo(post.timestamp)}</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.moreButton}>•••</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.contentContainer}>
        {post.type === 'short' && (
          <View style={styles.shortBadge}>
            <Text style={styles.shortBadgeText}>SHORT</Text>
          </View>
        )}
        <Image
          source={{ uri: post.image || post.video }}
          style={[
            styles.contentImage,
            post.type === 'short' && styles.shortImage
          ]}
          resizeMode="cover"
        />
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Heart size={24} color="#262626" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <MessageCircle size={24} color="#262626" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Send size={24} color="#262626" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity>
          <Bookmark size={24} color="#262626" />
        </TouchableOpacity>
      </View>

      {/* Likes and Caption */}
      <View style={styles.details}>
        <Text style={styles.likes}>{formatLikes(post.likes)} likes</Text>
        <View style={styles.captionContainer}>
          <Text style={styles.captionUsername}>{post.user.username}</Text>
          <Text style={styles.caption}> {post.caption}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
  },
  username: {
    fontSize: 14,
    fontWeight: '600',
    color: '#262626',
  },
  timestamp: {
    fontSize: 14,
    color: '#8e8e8e',
    marginLeft: 4,
  },
  moreButton: {
    fontSize: 16,
    color: '#262626',
    fontWeight: 'bold',
  },
  contentContainer: {
    position: 'relative',
  },
  shortBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    zIndex: 1,
  },
  shortBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  contentImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH,
  },
  shortImage: {
    height: SCREEN_WIDTH * 1.2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginRight: 16,
  },
  details: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  likes: {
    fontSize: 14,
    fontWeight: '600',
    color: '#262626',
    marginBottom: 4,
  },
  captionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  captionUsername: {
    fontSize: 14,
    fontWeight: '600',
    color: '#262626',
  },
  caption: {
    fontSize: 14,
    color: '#262626',
    flex: 1,
  },
});