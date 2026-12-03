// Cartina delle piste: anteprima nella scheda + visualizzatore a schermo intero con zoom (pizzica con due dita).
import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { ActivityIndicator, Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView as RNWebView } from 'react-native-webview';
import type { Resort } from '../data/types';
import { colors, radius, shadow, space } from '../theme';

// I tipi di react-native-webview non sono ancora allineati con React 19: tipo semplificato
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const WebView = RNWebView as unknown as React.ComponentType<any>;

// Pagina con la sola immagine: la WebView permette lo zoom con due dita su Android e iPhone
const viewerHtml = (src: string) => `<!doctype html><html><head>
<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=8, user-scalable=yes">
<style>html,body{margin:0;background:#0B1622;height:100%}body{display:flex;align-items:center;justify-content:center}
img{width:100%;height:auto;display:block}</style></head>
<body><img src="${src}" alt="Cartina delle piste"></body></html>`;

export function PisteMapSection({ resort }: { resort: Resort }) {
  const [open, setOpen] = useState(false);
  const map = resort.pisteMap;
  if (!map || (!map.image && !map.interactive)) return null;

  return (
    <View style={styles.card}>
      <View style={styles.headRow}>
        <Text style={styles.title}>🗺️ Cartina delle piste</Text>
      </View>

      {map.thumb || map.image ? (
        <Pressable onPress={() => setOpen(true)} style={styles.thumbWrap} accessibilityLabel="Apri la cartina delle piste">
          <Image source={{ uri: map.thumb ?? map.image! }} style={styles.thumb} resizeMode="cover" />
          <View style={styles.thumbBadge}>
            <Ionicons name="expand" size={14} color="#fff" />
            <Text style={styles.thumbBadgeText}>Tocca per aprire e ingrandire</Text>
          </View>
        </Pressable>
      ) : null}

      {map.interactive ? (
        <Pressable onPress={() => WebBrowser.openBrowserAsync(map.interactive!)} style={styles.linkBtn}>
          <Ionicons name="navigate-circle-outline" size={18} color={colors.primary} />
          <Text style={styles.linkText}>Cartina interattiva della stazione</Text>
          <Ionicons name="open-outline" size={16} color={colors.primary} />
        </Pressable>
      ) : null}

      <Modal visible={open} animationType="fade" onRequestClose={() => setOpen(false)} supportedOrientations={['portrait', 'landscape']}>
        <SafeAreaView style={styles.viewer} edges={['top', 'bottom']}>
          <View style={styles.viewerBar}>
            <Text style={styles.viewerTitle} numberOfLines={1}>
              {resort.name}
            </Text>
            <Pressable onPress={() => setOpen(false)} hitSlop={12} style={styles.closeBtn} accessibilityLabel="Chiudi">
              <Ionicons name="close" size={22} color="#fff" />
            </Pressable>
          </View>
          {map.image ? (
            <WebView
              source={{ html: viewerHtml(map.image), baseUrl: 'https://swiski.app/' }}
              originWhitelist={['*']}
              style={{ flex: 1, backgroundColor: '#0B1622' }}
              setBuiltInZoomControls
              setDisplayZoomControls={false}
              scalesPageToFit
              startInLoadingState
              renderLoading={() => (
                <View style={styles.loading}>
                  <ActivityIndicator color="#fff" />
                  <Text style={styles.loadingText}>Carico la cartina…</Text>
                </View>
              )}
            />
          ) : null}
          <Text style={styles.hint}>Pizzica con due dita per ingrandire · ruota il telefono per vederla più grande</Text>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: space.lg,
    gap: space.sm,
    ...shadow.card,
  },
  headRow: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  thumbWrap: { borderRadius: radius.md, overflow: 'hidden', backgroundColor: colors.tile },
  thumb: { width: '100%', aspectRatio: 16 / 9 },
  thumbBadge: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(15,34,51,0.75)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  thumbBadgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  linkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    paddingVertical: 10,
  },
  linkText: { flex: 1, color: colors.primaryDark, fontWeight: '700', fontSize: 14 },
  viewer: { flex: 1, backgroundColor: '#0B1622' },
  viewerBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: space.lg, paddingVertical: space.sm, gap: space.sm },
  viewerTitle: { flex: 1, color: '#fff', fontSize: 16, fontWeight: '700' },
  closeBtn: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 999, padding: 6 },
  loading: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0B1622', gap: 8 },
  loadingText: { color: 'rgba(255,255,255,0.8)', fontSize: 13 },
  hint: { color: 'rgba(255,255,255,0.7)', fontSize: 12, textAlign: 'center', paddingVertical: space.sm },
});
