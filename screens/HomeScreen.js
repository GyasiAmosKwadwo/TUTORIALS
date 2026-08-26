import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';

import PokemonCard from '../components/PokemonCard';
import { colors } from '../theme';

const LIST_URL = 'https://pokeapi.co/api/v2/pokemon?limit=20';
const SPRITE_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/';

export default function HomeScreen({ navigation }) {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadPokemon() {
      try {
        const response = await fetch(LIST_URL);
        if (!response.ok) {
          throw new Error('Request failed');
        }
        const data = await response.json();
        const list = data.results.map((item) => {
          const id = Number(item.url.split('/').filter(Boolean).pop());
          return { id, name: item.name, image: SPRITE_URL + id + '.png' };
        });
        setPokemon(list);
      } catch (e) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadPokemon();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.red} />
        <Text style={styles.message}>Loading Pokemon...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Could not load Pokemon. Please try again.</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.listContent}
      data={pokemon}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <PokemonCard
          name={item.name}
          image={item.image}
          number={item.id}
          onPress={() => navigation.navigate('PokemonDetails', { id: item.id, name: item.name })}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: 16,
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
});
