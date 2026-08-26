import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { colors, typeColors } from '../theme';

export default function PokemonDetailsScreen({ route, navigation }) {
  const { id } = route.params;

  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadDetails() {
      try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon/' + id);
        if (!response.ok) {
          throw new Error('Request failed');
        }
        const data = await response.json();
        setDetails(data);
      } catch (e) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadDetails();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.red} />
        <Text style={styles.message}>Loading details...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Could not load details. Please try again.</Text>
      </View>
    );
  }

  const types = details.types.map((entry) => entry.type.name);
  const mainColor = typeColors[types[0]] || colors.grey;
  const sprite = details.sprites.other['official-artwork'].front_default;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: mainColor }]} edges={['top']}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[styles.banner, { backgroundColor: mainColor }]}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={26} color={colors.white} />
          </TouchableOpacity>

          <Image source={{ uri: sprite }} style={styles.sprite} resizeMode="contain" />
        </View>

        <View style={styles.body}>
          <Text style={styles.name}>{details.name}</Text>
          <Text style={styles.number}>N°{String(details.id).padStart(3, '0')}</Text>

          <View style={styles.typeRow}>
            {types.map((type) => (
              <View key={type} style={[styles.typePill, { backgroundColor: typeColors[type] || colors.grey }]}>
                <Text style={styles.typeText}>{type}</Text>
              </View>
            ))}
          </View>

          <View style={styles.statRow}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>WEIGHT</Text>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{details.weight / 10} kg</Text>
              </View>
            </View>

            <View style={styles.stat}>
              <Text style={styles.statLabel}>HEIGHT</Text>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{details.height / 10} m</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    padding: 24,
  },
  message: {
    fontSize: 14,
    color: colors.grey,
    marginTop: 12,
    textAlign: 'center',
  },
  banner: {
    height: 260,
    borderBottomLeftRadius: 220,
    borderBottomRightRadius: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 12,
    left: 16,
  },
  sprite: {
    width: 190,
    height: 190,
  },
  body: {
    padding: 24,
  },
  name: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.dark,
    textTransform: 'capitalize',
  },
  number: {
    fontSize: 15,
    color: colors.grey,
    marginTop: 2,
  },
  typeRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  typePill: {
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 7,
    marginRight: 8,
  },
  typeText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  statRow: {
    flexDirection: 'row',
    marginTop: 28,
  },
  stat: {
    flex: 1,
    marginRight: 12,
  },
  statLabel: {
    fontSize: 11,
    letterSpacing: 1,
    color: colors.grey,
    marginBottom: 6,
  },
  statBox: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.dark,
  },
});
