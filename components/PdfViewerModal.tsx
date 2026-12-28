import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import ModalShell from '@/components/class-activities/ui/ModalShell';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';
import SvgLoader from '@/utils/SvgLoader';

const CHUNK_LENGTH = 1024 * 1024;

const WEB_PROPS = {
  originWhitelist: ['file://*'],
  showsVerticalScrollIndicator: false,
  showsHorizontalScrollIndicator: false,
};

type ViewerProps = {
  uri: string;
  onLoaded: () => void;
  onFailed: () => void;
};

/** iOS can show a PDF directly in a WebView. */
const IosPdf = ({ uri, onLoaded, onFailed }: ViewerProps) => (
  <WebView
    {...WEB_PROPS}
    source={{ uri }}
    allowingReadAccessToURL={uri}
    onLoad={onLoaded}
    onError={onFailed}
  />
);

/** Android can't, so the file is sent to the viewer page in assets/pdf-viewer. */
const AndroidPdf = ({ uri, onLoaded, onFailed }: ViewerProps) => {
  const webRef = useRef<WebView>(null);
  const [viewerUri, setViewerUri] = useState<string | null>(null);

  useEffect(() => {
    Asset.fromModule(require('@/assets/pdf-viewer/viewer.html'))
      .downloadAsync()
      .then((asset) => setViewerUri(asset.localUri))
      .catch(onFailed);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const sendPdf = async () => {
    try {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      for (let i = 0; i < base64.length; i += CHUNK_LENGTH) {
        const chunk = base64.slice(i, i + CHUNK_LENGTH);
        webRef.current?.injectJavaScript(`window.addPdfChunk("${chunk}"); true;`);
      }
      webRef.current?.injectJavaScript('window.openPdf(); true;');
    } catch {
      onFailed();
    }
  };

  const onMessage = (event: WebViewMessageEvent) => {
    const { type } = JSON.parse(event.nativeEvent.data);
    if (type === 'ready') sendPdf();
    if (type === 'loaded') onLoaded();
    if (type === 'error') onFailed();
  };

  if (!viewerUri) return null;

  return (
    <WebView
      {...WEB_PROPS}
      ref={webRef}
      source={{ uri: viewerUri }}
      allowFileAccess
      setDisplayZoomControls={false}
      onMessage={onMessage}
      onError={onFailed}
    />
  );
};

const PdfViewer = Platform.OS === 'ios' ? IosPdf : AndroidPdf;

type PdfViewerModalProps = {
  title: string;
  /** Path of the PDF on the tablet. */
  uri: string;
  onClose: () => void;
};

/** Small popup with a read-only view of a PDF. Render it only while it's open. */
const PdfViewerModal = ({ title, uri, onClose }: PdfViewerModalProps) => {
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');

  return (
    <ModalShell
      visible
      onClose={onClose}
      width={640}
      height={560}
      boxStyle={styles.box}
    >
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Pressable
          style={styles.close}
          onPress={onClose}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Close PDF"
        >
          <SvgLoader
            svgFilePath="timelinePopupClose"
            width={14}
            height={14}
            color={modalTokens.closeMuted}
          />
        </Pressable>
      </View>

      <View style={styles.body}>
        <PdfViewer
          uri={uri}
          onLoaded={() => setStatus('ready')}
          onFailed={() => setStatus('failed')}
        />
        {status !== 'ready' ? (
          <View style={styles.cover}>
            {status === 'loading' ? (
              <ActivityIndicator size="large" color={modalTokens.ink} />
            ) : (
              <Text style={styles.failedText}>
                Couldn’t open this PDF. Please upload it again.
              </Text>
            )}
          </View>
        ) : null}
      </View>
    </ModalShell>
  );
};

const styles = StyleSheet.create({
  // Keeps the popup on screen on smaller tablets.
  box: {
    maxWidth: '90%',
    maxHeight: '90%',
  },
  header: {
    height: 56,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderBottomWidth: 1,
    borderBottomColor: modalTokens.divider,
  },
  title: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: modalTokens.ink,
    fontFamily: 'Montserrat_600SemiBold',
    includeFontPadding: false,
  },
  close: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
  },
  cover: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1EFEA',
  },
  failedText: {
    fontSize: 14,
    lineHeight: 20,
    color: modalTokens.muted,
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default PdfViewerModal;
