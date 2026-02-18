import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSubscriptionStore } from '../store/subscriptionStore';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/Button';
import { LoadingSpinner, ErrorMessage } from '../components/LoadingState';

export const PlansScreen = ({ navigation }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const {
    plans,
    currentSubscription,
    isLoading,
    error,
    fetchPlans,
    fetchMySubscription,
    subscribe,
    clearError,
  } = useSubscriptionStore();

  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    fetchPlans();
    if (isAuthenticated) {
      fetchMySubscription();
    }
  }, []);

  const handleSubscribe = async (planId) => {
    if (!isAuthenticated) {
      navigation.navigate('Login');
      return;
    }

    try {
      setSelectedPlan(planId);
      await subscribe(planId);
      Alert.alert('Sucesso', 'Inscrição realizada com sucesso!');
    } catch (error) {
      Alert.alert('Erro', error.response?.data?.message || 'Erro ao se inscrever');
    } finally {
      setSelectedPlan(null);
    }
  };

  const renderPlanCard = ({ item }) => {
    const isCurrentPlan = currentSubscription?.planId === item.id;
    const isSelected = selectedPlan === item.id;

    return (
      <View
        style={[
          styles.planCard,
          isCurrentPlan && styles.activePlan,
          isSelected && styles.selectedPlan,
        ]}
      >
        <View style={styles.planHeader}>
          <Text style={styles.planName}>{item.name}</Text>
          {isCurrentPlan && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Ativo</Text>
            </View>
          )}
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>R$ {item.price}</Text>
          <Text style={styles.period}>/{item.billingPeriod}</Text>
        </View>

        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.features}>
          {item.features.map((feature, index) => (
            <View key={index} style={styles.feature}>
              <MaterialIcons name="check-circle" size={16} color="#4F46E5" />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        <Button
          title={isCurrentPlan ? 'Seu plano atual' : 'Escolher plano'}
          onPress={() => handleSubscribe(item.id)}
          loading={isSelected && isLoading}
          disabled={isCurrentPlan || isSelected}
          style={styles.planButton}
          variant={isCurrentPlan ? 'secondary' : 'primary'}
        />
      </View>
    );
  };

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <ErrorMessage
          message={error}
          retry={() => {
            clearError();
            fetchPlans();
          }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Escolha seu plano</Text>
          <Text style={styles.subtitle}>Acesso ilimitado a todo conteúdo</Text>
        </View>

        {isLoading && plans.length === 0 ? (
          <LoadingSpinner />
        ) : (
          <FlatList
            data={plans}
            renderItem={renderPlanCard}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            contentContainerStyle={styles.listContent}
          />
        )}

        {currentSubscription && (
          <View style={styles.currentSubscriptionInfo}>
            <Text style={styles.infoTitle}>Sua assinatura atual</Text>
            <Text style={styles.infoText}>
              Plano: <Text style={styles.infoBold}>{currentSubscription.planName}</Text>
            </Text>
            <Text style={styles.infoText}>
              Válida até:{' '}
              <Text style={styles.infoBold}>
                {new Date(currentSubscription.expiresAt).toLocaleDateString('pt-BR')}
              </Text>
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 20,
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
  listContent: {
    marginBottom: 24,
  },
  planCard: {
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activePlan: {
    borderColor: '#4F46E5',
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
  },
  selectedPlan: {
    opacity: 0.7,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  planName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  badge: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4F46E5',
  },
  period: {
    fontSize: 14,
    color: '#9CA3AF',
    marginLeft: 4,
  },
  description: {
    color: '#D1D5DB',
    fontSize: 14,
    marginBottom: 16,
  },
  features: {
    marginBottom: 20,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  featureText: {
    color: '#D1D5DB',
    fontSize: 14,
    marginLeft: 8,
  },
  planButton: {
    marginTop: 8,
  },
  currentSubscriptionInfo: {
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  infoText: {
    color: '#D1D5DB',
    fontSize: 14,
    marginBottom: 8,
  },
  infoBold: {
    fontWeight: '600',
    color: '#4F46E5',
  },
});
