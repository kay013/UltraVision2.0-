import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuthStore } from '../store/authStore';
import { useSubscriptionStore } from '../store/subscriptionStore';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { userService } from '../api/services';
import { LoadingSpinner } from '../components/LoadingState';

export const ProfileScreen = ({ navigation }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  const { user, logout } = useAuthStore();
  const { currentSubscription, fetchMySubscription } = useSubscriptionStore();

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
    fetchMySubscription();
  }, [user]);

  const handleLogout = () => {
    Alert.alert('Sair', 'Tem certeza que deseja sair?', [
      { text: 'Cancelar', onPress: () => {} },
      {
        text: 'Sair',
        onPress: async () => {
          await logout();
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
        },
      },
    ]);
  };

  const handleSaveProfile = async () => {
    if (!name.trim()) {
      setErrors({ name: 'Nome é obrigatório' });
      return;
    }

    setIsLoading(true);
    try {
      await userService.updateProfile({ name, email });
      Alert.alert('Sucesso', 'Perfil atualizado com sucesso!');
      setIsEditing(false);
      setErrors({});
    } catch (error) {
      Alert.alert('Erro', error.response?.data?.message || 'Erro ao atualizar perfil');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePassword = () => {
    navigation.navigate('ChangePassword');
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <LoadingSpinner />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user.name.charAt(0).toUpperCase()}
            </Text>
          </View>
          <Text style={styles.title}>Meu Perfil</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Informações Pessoais</Text>
            <TouchableOpacity
              onPress={() => {
                setIsEditing(!isEditing);
                if (isEditing) {
                  setName(user.name);
                  setEmail(user.email);
                  setErrors({});
                }
              }}
            >
              <MaterialIcons
                name={isEditing ? 'close' : 'edit'}
                size={20}
                color="#4F46E5"
              />
            </TouchableOpacity>
          </View>

          {isEditing ? (
            <>
              <Text style={styles.label}>Nome</Text>
              <Input
                placeholder="Seu nome"
                value={name}
                onChangeText={setName}
                error={errors.name}
                editable={!isLoading}
              />

              <Text style={styles.label}>Email</Text>
              <Input
                placeholder="seu@email.com"
                value={email}
                onChangeText={setEmail}
                editable={false}
              />

              <Button
                title="Salvar"
                onPress={handleSaveProfile}
                loading={isLoading}
                size="large"
                style={styles.saveButton}
              />
            </>
          ) : (
            <>
              <View style={styles.infoItem}>
                <MaterialIcons name="person" size={20} color="#4F46E5" />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Nome</Text>
                  <Text style={styles.infoValue}>{user.name}</Text>
                </View>
              </View>

              <View style={styles.infoItem}>
                <MaterialIcons name="email" size={20} color="#4F46E5" />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Email</Text>
                  <Text style={styles.infoValue}>{user.email}</Text>
                </View>
              </View>
            </>
          )}
        </View>

        {currentSubscription && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Sua Assinatura</Text>
            <View style={styles.subscriptionCard}>
              <View style={styles.subscriptionItem}>
                <Text style={styles.subscriptionLabel}>Plano</Text>
                <Text style={styles.subscriptionValue}>
                  {currentSubscription.planName}
                </Text>
              </View>
              <View style={styles.subscriptionItem}>
                <Text style={styles.subscriptionLabel}>Status</Text>
                <View style={styles.statusBadge}>
                  <MaterialIcons name="check-circle" size={16} color="#10B981" />
                  <Text style={styles.statusText}>Ativo</Text>
                </View>
              </View>
              <View style={styles.subscriptionItem}>
                <Text style={styles.subscriptionLabel}>Válida até</Text>
                <Text style={styles.subscriptionValue}>
                  {new Date(currentSubscription.expiresAt).toLocaleDateString(
                    'pt-BR'
                  )}
                </Text>
              </View>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Segurança</Text>
          <Button
            title="Alterar Senha"
            variant="secondary"
            onPress={handleChangePassword}
            style={styles.securityButton}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mais opções</Text>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Help')}
          >
            <MaterialIcons name="help" size={20} color="#4F46E5" />
            <Text style={styles.menuText}>Ajuda</Text>
            <MaterialIcons name="chevron-right" size={20} color="#6B7280" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Settings')}
          >
            <MaterialIcons name="settings" size={20} color="#4F46E5" />
            <Text style={styles.menuText}>Configurações</Text>
            <MaterialIcons name="chevron-right" size={20} color="#6B7280" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
            <MaterialIcons name="logout" size={20} color="#EF4444" />
            <Text style={[styles.menuText, styles.logoutText]}>Sair</Text>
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
    alignItems: 'center',
    paddingVertical: 32,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  label: {
    color: '#D1D5DB',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 12,
    marginBottom: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#1F2937',
    borderRadius: 8,
    marginBottom: 12,
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
  infoLabel: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  infoValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },
  subscriptionCard: {
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  subscriptionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#111827',
  },
  subscriptionLabel: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  subscriptionValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusText: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '600',
  },
  saveButton: {
    marginTop: 20,
  },
  securityButton: {
    marginTop: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  menuText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 12,
    flex: 1,
  },
  logoutText: {
    color: '#EF4444',
  },
});
