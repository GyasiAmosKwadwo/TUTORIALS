import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../theme';

export default function PokemonCard({ name, image, number, onPress }) {
  const [favourite, setFavourite] = useState(false);

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={onPress}>
      <View style={styles.info}>
        <Text style={styles.number}>N°{String(number).padStart(3, '0')}</Text>
        <Text style={styles.name}>{name}</Text>
      </View>

      <View style={styles.imageBox}>
        <TouchableOpacity
          style={styles.heart}
          activeOpacity={0.7}
          onPress={() => setFavourite(!favourite)}
        >
          <Ionicons
            name={favourite ? 'heart' : 'heart-outline'}
            size={18}
            color={favourite ? colors.red : colors.dark}
          />
        </TouchableOpacity>

        <Image source={{ uri: image }} style={styles.sprite} resizeMode="contain" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.lightGrey,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
    height: 104,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  number: {
    fontSize: 12,
    color: colors.grey,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.dark,
    textTransform: 'capitalize',
    marginTop: 2,
  },
  imageBox: {
    width: 128,
    backgroundColor: colors.imageGrey,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  sprite: {
    width: 84,
    height: 84,
  },
});
