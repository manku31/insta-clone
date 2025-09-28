import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
  PanResponder,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { X } from 'lucide-react-native';
import type { Story } from '@/types/Story';

interface StoryViewerProps {
  stories: Story[];
  initialIndex: number;
  onClose: () => void;
  onStoryChange: (index: number) => void;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const STORY_DURATION = 5000; // 5 seconds

export default function StoryViewer({
  stories,
  initialIndex,
  onClose,
  onStoryChange,
}: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [loading, setLoading] = useState(true);
  const [paused, setPaused] = useState(false);
  
  const progressAnimations = useRef(
    stories.map(() => new Animated.Value(0))
  ).current;
  const currentAnimation = useRef<Animated.CompositeAnimation | null>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const currentStory = stories[currentIndex];

  // Progress animation
  const startProgress = () => {
    if (paused || loading) return;
    
    const progressAnim = progressAnimations[currentIndex];
    progressAnim.setValue(0);
    
    currentAnimation.current = Animated.timing(progressAnim, {
      toValue: 1,
      duration: STORY_DURATION,
      useNativeDriver: false,
    });
    
    currentAnimation.current.start(({ finished }) => {
      if (finished && !paused) {
        goToNext();
      }
    });
  };

  const pauseProgress = () => {
    setPaused(true);
    currentAnimation.current?.stop();
  };

  const resumeProgress = () => {
    setPaused(false);
  };

  const goToNext = () => {
    if (currentIndex < stories.length - 1) {
      changeStory(currentIndex + 1);
    } else {
      onClose();
    }
  };

  const goToPrevious = () => {
    if (currentIndex > 0) {
      changeStory(currentIndex - 1);
    } else {
      onClose();
    }
  };

  const changeStory = (newIndex: number) => {
    // Reset current progress
    currentAnimation.current?.stop();
    
    // Fade transition
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      setCurrentIndex(newIndex);
      setLoading(true);
      onStoryChange(newIndex);
      
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }).start();
    });
  };

  // Pan responder for swipe gestures
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dy) > 50;
      },
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) {
          // Swipe down to close
          const progress = Math.min(gestureState.dy / 200, 1);
          fadeAnim.setValue(1 - progress * 0.5);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > 100) {
          onClose();
        } else {
          Animated.spring(fadeAnim, {
            toValue: 1,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  useEffect(() => {
    if (!loading && !paused) {
      startProgress();
    }
    
    return () => {
      currentAnimation.current?.stop();
    };
  }, [currentIndex, loading, paused]);

  const handleImageLoad = () => {
    setLoading(false);
  };

  const handleLeftTap = () => {
    goToPrevious();
  };

  const handleRightTap = () => {
    goToNext();
  };

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      {/* Progress bars */}
      <View style={styles.progressContainer}>
        {stories.map((_, index) => (
          <View key={index} style={styles.progressBar}>
            <View style={styles.progressBackground} />
            <Animated.View
              style={[
                styles.progressForeground,
                {
                  width: progressAnimations[index].interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%'],
                  }),
                },
                index < currentIndex && styles.progressCompleted,
              ]}
            />
          </View>
        ))}
      </View>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Image source={{ uri: currentStory.user.avatar }} style={styles.userAvatar} />
          <Text style={styles.username}>{currentStory.user.username}</Text>
          <Text style={styles.timestamp}>2h</Text>
        </View>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <X size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Story content */}
      <Animated.View style={[styles.storyContainer, { opacity: fadeAnim }]}>
        <Image
          source={{ uri: currentStory.image }}
          style={styles.storyImage}
          onLoad={handleImageLoad}
          resizeMode="cover"
        />
        
        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        )}
      </Animated.View>

      {/* Navigation areas */}
      <TouchableOpacity
        style={[styles.navigationArea, styles.leftArea]}
        onPress={handleLeftTap}
        onPressIn={pauseProgress}
        onPressOut={resumeProgress}
        activeOpacity={1}
      />
      <TouchableOpacity
        style={[styles.navigationArea, styles.rightArea]}
        onPress={handleRightTap}
        onPressIn={pauseProgress}
        onPressOut={resumeProgress}
        activeOpacity={1}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  progressContainer: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingTop: 60,
    paddingBottom: 8,
    gap: 4,
  },
  progressBar: {
    flex: 1,
    height: 2,
    position: 'relative',
  },
  progressBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 1,
  },
  progressForeground: {
    height: 2,
    backgroundColor: '#fff',
    borderRadius: 1,
  },
  progressCompleted: {
    width: '100%' as any,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
  },
  username: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
  },
  timestamp: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
  },
  closeButton: {
    padding: 8,
  },
  storyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT - 200,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  navigationArea: {
    position: 'absolute',
    top: 100,
    bottom: 0,
    width: SCREEN_WIDTH / 2,
  },
  leftArea: {
    left: 0,
  },
  rightArea: {
    right: 0,
  },
});