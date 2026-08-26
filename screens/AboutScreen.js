import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../theme';

export default function AboutScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.iconBadge}>
          <Ionicons name="information-circle-outline" size={42} color={colors.white} />
        </View>
        <Text style={styles.eyebrow}>POKEMON EXPLORER</Text>
        <Text style={styles.title}>About the app</Text>
        <Text style={styles.intro}>
          A simple field guide for discovering Pokemon and learning more about each one.
        </Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.cardHeading}>
          <View style={styles.headingMark} />
          <Text style={styles.cardTitle}>Project details</Text>
        </View>

        <View style={styles.detailRow}>
          <View style={[styles.detailIcon, styles.redIcon]}>
            <Ionicons name="person-outline" size={18} color={colors.red} />
          </View>
          <View style={styles.detailCopy}>
            <Text style={styles.label}>Developed by</Text>
            <Text style={styles.value}>Gyasi Amos Kwadwo</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.detailRow}>
          <View style={[styles.detailIcon, styles.blueIcon]}>
            <Ionicons name="school-outline" size={18} color={colors.blue} />
          </View>
          <View style={styles.detailCopy}>
            <Text style={styles.label}>Student ID</Text>
            <Text style={styles.value}>22245133</Text>
          </View>
        </View>
      </View>

      <Text style={styles.footer}>Built for Pokemon fans</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 22,
    paddingTop: 48,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  iconBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: colors.red,
    shadowColor: colors.red,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.8,
    color: colors.red,
    marginTop: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.dark,
    marginTop: 6,
  },
  intro: {
    fontSize: 15,
    color: colors.grey,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 10,
  },
  profileCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 20,
    marginTop: 34,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 14,
    elevation: 3,
  },
  cardHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headingMark: {
    width: 4,
    height: 20,
    borderRadius: 2,
    backgroundColor: colors.blue,
    marginRight: 10,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.dark,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    borderRadius: 12,
  },
  redIcon: {
    backgroundColor: '#FFF0F0',
  },
  blueIcon: {
    backgroundColor: '#EEF3FF',
  },
  detailCopy: {
    flex: 1,
    marginLeft: 13,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.grey,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.dark,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 16,
  },
  footer: {
    alignSelf: 'center',
    fontSize: 12,
    color: colors.grey,
    marginTop: 28,
  },
});
