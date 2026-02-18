import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Share,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Video } from 'expo-av';
import * as FileSystem from 'expo-file-system';
import { useContentStore } from '../store/contentStore';
import { useSubscriptionStore } from '../store/subscriptionStore';
import { Button } from '../components/Button';
import { LoadingSpinner, ErrorMessage } from '../components/LoadingState';

export const ContentScreen = ({ route, navigation }) => {
  const { contentId } = route.params;
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [progress, setProgress] = useState(0);

  const { selectedContent, isLoading, error, fetchContentById } = useContentStore();
  const { currentSubscription } = useSubscriptionStore();

  useEffect(() => {
    fetchContentById(contentId);
    checkIfDownloaded();
  }, [contentId]);

  const checkIfDownloaded = async () => {
    try {
      const downloadDir = `${FileSystem.documentDirectory}videos/`;
      const filename = `${contentId}.mp4`;
      const fileInfo = await FileSystem.getInfoAsync(`${downloadDir}${filename}`);
      setIsDownloaded(fileInfo.exists);
    } catch (error) {
      console.error('Error checking download:', error);
    }
  };

  const handleDownload = async () => {
    if (!currentSubscription) {
      Alert.alert('Assinatura Necessária', 'Assine um plano para baixar conteúdo offline');
      return;
    }

    setIsDownloading(true);
    try {
      const downloadDir = `${FileSystem.documentDirectory}videos/`;
      await FileSystem.makeDirectoryAsync(downloadDir, { intermediates: true });

      const filename = `${contentId}.mp4`;
      const downloadResumable = FileSystem.createDownloadResumable(
        selectedContent.videoUrl,
        `${downloadDir}${filename}`,
        {},
        (downloadProgress) => {
          const progress =
            downloadProgress.totalBytesWritten /
            downloadProgress.totalBytesExpectedToWrite;
          setProgress(progress);
        }
      );

      await downloadResumable.downloadAsync();
      setIsDownloaded(true);
      Alert.alert('Sucesso', 'Vídeo baixado com sucesso!');
    } catch (error) {
      Alert.alert('Erro', 'Erro ao baixar vídeo');
      console.error('Download error:', error);
    } finally {
      setIsDownloading(false);
      setProgress(0);
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Assista ${selectedContent.title} no UltraVision!`,
        title: selectedContent.title,
      });
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <LoadingSpinner />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <ErrorMessage message={error} />
      </SafeAreaView>
    );
  }

  if (!selectedContent) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Conteúdo não encontrado</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <View style={styles.videoContainer}>
          <Video
            source={{ uri: selectedContent.videoUrl }}
            style={styles.video}
            useNativeControls
            resizeMode="contain"
            progressUpdateIntervalMillis={500}
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{selectedContent.title}</Text>

          <View style={styles.metadata}>
            <View style={styles.metaItem}>
              <MaterialIcons name="calendar-today" size={16} color="#9CA3AF" />
              <Text style={styles.metaText}>
                {new Date(selectedContent.releaseDate).getFullYear()}
              </Text>
            </View>
            {selectedContent.rating && (
              <View style={styles.metaItem}>
                <MaterialIcons name="star" size={16} color="#FBBF24" />
                <Text style={styles.metaText}>{selectedContent.rating}</Text>
              </View>
            )}
            {selectedContent.duration && (
              <View style={styles.metaItem}>
                <MaterialIcons name="schedule" size={16} color="#9CA3AF" />
                <Text style={styles.metaText}>
                  {Math.floor(selectedContent.duration / 60)}min
                </Text>
              </View>
            )}
          </View>

          <Text style={styles.description}>{selectedContent.description}</Text>

          {selectedContent.cast && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Elenco</Text>
              <Text style={styles.sectionContent}>{selectedContent.cast}</Text>
            </View>
          )}

          <View style={styles.actions}>
            <Button
              title={isDownloaded ? 'Baixado' : 'Baixar'}
              variant="secondary"
              size="small"
              onPress={handleDownload}
              loading={isDownloading}
              disabled={isDownloaded}
              style={styles.actionButton}
            />

            <Button
              title="Compartilhar"
              variant="secondary"
              size="small"
              onPress={handleShare}
              style={styles.actionButton}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  backButton: {
    position: 'absolute',
    top: 16,
    left: 16,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoContainer: {
    width: '100%',
    height: 250,
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  metadata: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  description: {
    color: '#D1D5DB',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  sectionContent: {
    color: '#D1D5DB',
    fontSize: 14,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});
