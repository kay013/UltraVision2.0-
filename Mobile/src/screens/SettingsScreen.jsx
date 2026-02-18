import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const SettingsScreen = () => {
  const [settings, setSettings] = useState({
    pushNotifications: true,
    emailNotifications: false,
    autoPlayNext: true,
    autoPlayPreview: true,
    qualityWiFi: '1080p',
    qualityMobile: '480p',
    matureContent: false,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem('app_settings');
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const saveSettings = async (newSettings) => {
    try {
      await AsyncStorage.setItem('app_settings', JSON.stringify(newSettings));
      setSettings(newSettings);
    } catch (error) {
      Alert.alert('Erro', 'Erro ao salvar configurações');
    }
  };

  const toggleSetting = (key) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    saveSettings(newSettings);
  };

  const updateQuality = (type, quality) => {
    const newSettings = {
      ...settings,
      [type]: quality,
    };
    saveSettings(newSettings);
  };

  const handleClearCache = () => {
    Alert.alert(
      'Limpar Cache',
      'Tem certeza que deseja limpar o cache da aplicação?',
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Limpar',
          onPress: async () => {
            try {
              // Aqui você implementaria a lógica para limpar o cache
              Alert.alert(
                'Sucesso',
                'Cache limpo com sucesso!'
              );
            } catch (error) {
              Alert.alert('Erro', 'Erro ao limpar cache');
            }
          },
        },
      ]
    );
  };

  const handleClearDownloads = () => {
    Alert.alert(
      'Deletar Downloads',
      'Tem certeza que deseja deletar todos os vídeos baixados?',
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Deletar',
          onPress: async () => {
            try {
              // Aqui você implementaria a lógica para deletar downloads
              Alert.alert(
                'Sucesso',
                'Todos os downloads foram deletados!'
              );
            } catch (error) {
              Alert.alert('Erro', 'Erro ao deletar downloads');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Configurações</Text>
        </View>

        {/* Notificações */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notificações</Text>

          <View style={styles.settingItem}>
            <View style={styles.settingContent}>
              <MaterialIcons name="notifications" size={20} color="#4F46E5" />
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingName}>Push Notifications</Text>
                <Text style={styles.settingDescription}>Receba alertas</Text>
              </View>
            </View>
            <Switch
              value={settings.pushNotifications}
              onValueChange={() => toggleSetting('pushNotifications')}
              trackColor={{ false: '#3B4556', true: '#4F46E5' }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingContent}>
              <MaterialIcons name="mail" size={20} color="#4F46E5" />
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingName}>Email Notifications</Text>
                <Text style={styles.settingDescription}>Novidades por email</Text>
              </View>
            </View>
            <Switch
              value={settings.emailNotifications}
              onValueChange={() => toggleSetting('emailNotifications')}
              trackColor={{ false: '#3B4556', true: '#4F46E5' }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* Reprodução */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reprodução</Text>

          <View style={styles.settingItem}>
            <View style={styles.settingContent}>
              <MaterialIcons name="play-arrow" size={20} color="#4F46E5" />
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingName}>Auto Play Próximo</Text>
                <Text style={styles.settingDescription}>Reproduzir próximo episódio</Text>
              </View>
            </View>
            <Switch
              value={settings.autoPlayNext}
              onValueChange={() => toggleSetting('autoPlayNext')}
              trackColor={{ false: '#3B4556', true: '#4F46E5' }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingContent}>
              <MaterialIcons name="preview" size={20} color="#4F46E5" />
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingName}>Auto Play Preview</Text>
                <Text style={styles.settingDescription}>Reproduzir prévia</Text>
              </View>
            </View>
            <Switch
              value={settings.autoPlayPreview}
              onValueChange={() => toggleSetting('autoPlayPreview')}
              trackColor={{ false: '#3B4556', true: '#4F46E5' }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* Qualidade de Vídeo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Qualidade de Vídeo</Text>

          <View style={styles.qualitySection}>
            <Text style={styles.qualityLabel}>WiFi</Text>
            <View style={styles.qualityOptions}>
              {['480p', '720p', '1080p', '4K'].map((quality) => (
                <TouchableOpacity
                  key={quality}
                  style={[
                    styles.qualityButton,
                    settings.qualityWiFi === quality && styles.activeQuality,
                  ]}
                  onPress={() => updateQuality('qualityWiFi', quality)}
                >
                  <Text
                    style={[
                      styles.qualityButtonText,
                      settings.qualityWiFi === quality &&
                        styles.activeQualityText,
                    ]}
                  >
                    {quality}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.qualitySection}>
            <Text style={styles.qualityLabel}>Dados Móveis</Text>
            <View style={styles.qualityOptions}>
              {['360p', '480p', '720p', '1080p'].map((quality) => (
                <TouchableOpacity
                  key={quality}
                  style={[
                    styles.qualityButton,
                    settings.qualityMobile === quality && styles.activeQuality,
                  ]}
                  onPress={() => updateQuality('qualityMobile', quality)}
                >
                  <Text
                    style={[
                      styles.qualityButtonText,
                      settings.qualityMobile === quality &&
                        styles.activeQualityText,
                    ]}
                  >
                    {quality}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Conteúdo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Conteúdo</Text>

          <View style={styles.settingItem}>
            <View style={styles.settingContent}>
              <MaterialIcons name="warning" size={20} color="#4F46E5" />
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingName}>Conteúdo Adulto</Text>
                <Text style={styles.settingDescription}>Mostrar conteúdo classificado</Text>
              </View>
            </View>
            <Switch
              value={settings.matureContent}
              onValueChange={() => toggleSetting('matureContent')}
              trackColor={{ false: '#3B4556', true: '#4F46E5' }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* Armazenamento */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Armazenamento</Text>

          <TouchableOpacity
            style={styles.dangerButton}
            onPress={handleClearCache}
          >
            <MaterialIcons name="delete-outline" size={20} color="#EF4444" />
            <View style={styles.dangerButtonContent}>
              <Text style={styles.dangerButtonText}>Limpar Cache</Text>
              <Text style={styles.dangerButtonDescription}>
                Liberar espaço em armazenamento
              </Text>
            </View>
            <MaterialIcons name="chevron-right" size={20} color="#6B7280" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dangerButton}
            onPress={handleClearDownloads}
          >
            <MaterialIcons name="cloud-download" size={20} color="#EF4444" />
            <View style={styles.dangerButtonContent}>
              <Text style={styles.dangerButtonText}>Deletar Downloads</Text>
              <Text style={styles.dangerButtonDescription}>
                Remover vídeos offline
              </Text>
            </View>
            <MaterialIcons name="chevron-right" size={20} color="#6B7280" />
          </TouchableOpacity>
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
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  settingName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  settingDescription: {
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 2,
  },
  qualitySection: {
    marginBottom: 16,
  },
  qualityLabel: {
    color: '#D1D5DB',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  qualityOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  qualityButton: {
    flex: 1,
    backgroundColor: '#1F2937',
    borderRadius: 6,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  activeQuality: {
    borderColor: '#4F46E5',
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
  },
  qualityButtonText: {
    color: '#9CA3AF',
    fontSize: 12,
    fontWeight: '500',
  },
  activeQualityText: {
    color: '#4F46E5',
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#3B4556',
  },
  dangerButtonContent: {
    flex: 1,
    marginLeft: 12,
  },
  dangerButtonText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '500',
  },
  dangerButtonDescription: {
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 2,
  },
});
