import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuthStore } from '../store/authStore';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export const SignupScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [agreed, setAgreed] = useState(false);
  
  const { signup, isLoading } = useAuthStore();

  const validateForm = () => {
    const newErrors = {};
    
    if (!name) {
      newErrors.name = 'Nome é obrigatório';
    } else if (name.length < 3) {
      newErrors.name = 'Nome deve ter no mínimo 3 caracteres';
    }
    
    if (!email) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email inválido';
    }
    
    if (!password) {
      newErrors.password = 'Senha é obrigatória';
    } else if (password.length < 6) {
      newErrors.password = 'Senha deve ter no mínimo 6 caracteres';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Senhas não coincidem';
    }

    if (!agreed) {
      newErrors.agreed = 'Você deve concordar com os Termos de Serviço';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    Keyboard.dismiss();
    
    if (!validateForm()) {
      return;
    }

    try {
      await signup(name, email, password);
    } catch (error) {
      Alert.alert('Erro', error.response?.data?.message || 'Erro ao criar conta');
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={styles.title}>Criar Conta</Text>
            <Text style={styles.subtitle}>Comece a assistir agora</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Nome Completo</Text>
            <Input
              placeholder="João Silva"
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
              keyboardType="email-address"
              error={errors.email}
              autoCapitalize="none"
              editable={!isLoading}
            />

            <Text style={styles.label}>Senha</Text>
            <Input
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              error={errors.password}
              editable={!isLoading}
            />

            <Text style={styles.label}>Confirmar Senha</Text>
            <Input
              placeholder="••••••••"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              error={errors.confirmPassword}
              editable={!isLoading}
            />

            <View style={styles.terms}>
              <TouchableOpacity
                onPress={() => setAgreed(!agreed)}
                style={styles.checkbox}
                disabled={isLoading}
              >
                {agreed ? (
                  <MaterialIcons name="check-box" size={24} color="#4F46E5" />
                ) : (
                  <MaterialIcons name="check-box-outline-blank" size={24} color="#9CA3AF" />
                )}
              </TouchableOpacity>
              <Text style={styles.termsText}>
                Concordo com os{' '}
                <Text style={styles.termsLink}>Termos de Serviço</Text>
                {' '}e{' '}
                <Text style={styles.termsLink}>Privacidade</Text>
              </Text>
            </View>
            {errors.agreed && <Text style={styles.errorText}>{errors.agreed}</Text>}

            <Button
              title="Criar Conta"
              onPress={handleSignup}
              loading={isLoading}
              style={styles.button}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Já tem conta? </Text>
            <Button
              title="Entre aqui"
              variant="secondary"
              size="small"
              onPress={() => navigation.navigate('Login')}
              disabled={isLoading}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#1F2937',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  form: {
    marginBottom: 32,
  },
  label: {
    color: '#D1D5DB',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 16,
    marginBottom: 8,
  },
  terms: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  checkbox: {
    marginRight: 12,
  },
  termsText: {
    color: '#9CA3AF',
    fontSize: 14,
    flex: 1,
  },
  termsLink: {
    color: '#4F46E5',
    fontWeight: '600',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginLeft: 36,
  },
  button: {
    marginTop: 24,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: '#9CA3AF',
    fontSize: 14,
  },
});
