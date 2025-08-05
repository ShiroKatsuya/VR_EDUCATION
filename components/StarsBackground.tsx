import React, { useEffect } from 'react';
import { Dimensions, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface StarData {
  id: number;
  x: number;
  y: number;
}

const Star: React.FC<{ data: StarData; time: Animated.SharedValue<number>; screenWidth: number; screenHeight: number }> = ({ data, time, screenWidth, screenHeight }) => {
  const style = useAnimatedStyle(() => {
    const z = data.id / 150; // Using id for z-axis distribution
    const perspective = 300; // Adjust for more or less perspective

    const x = (data.x - 0.5) * screenWidth; // Normalize x to screen width
    const y = (data.y - 0.5) * screenHeight; // Normalize y to screen height

    const scale = 0.5 + 0.5 * z;
    const opacity = 0.5 + 0.5 * z;

    // Simple circular motion based on time and star's id
    const offsetX = Math.sin(time.value * 0.001 + data.id * 0.1) * 10; // Small horizontal movement
    const offsetY = Math.cos(time.value * 0.001 + data.id * 0.1) * 10; // Small vertical movement

    return {
      position: 'absolute',
      left: x + offsetX,
      top: y + offsetY,
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: 'white',
      transform: [{ scale }],
      opacity,
    };
  });

  return <Animated.View style={style} />;
};

const StarsBackground: React.FC = () => {
  const time = useSharedValue(0);
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;
  
  const stars: StarData[] = Array.from({ length: 150 }).map((_, i) => ({
    id: i,
    x: Math.random(),
    y: Math.random(),
  }));

  useEffect(() => {
    time.value = withRepeat(withTiming(100000, { duration: 100000, easing: Easing.linear }), -1, false);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: 'black', position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
      {stars.map((star) => (
        <Star key={star.id} data={star} time={time} screenWidth={screenWidth} screenHeight={screenHeight} />
      ))}
    </View>
  );
};

export default StarsBackground;