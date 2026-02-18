import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const faqs = [
  {
    question: 'Como faço para cancelar minha assinatura?',
    answer:
      'Você pode cancelar sua assinatura a qualquer momento na seção "Perfil" > "Sua Assinatura". O acesso continuará válido até o final do período de cobrança.',
  },
  {
    question: 'Posso baixar conteúdo para assistir offline?',
    answer:
      'Sim! Com uma assinatura ativa, toque no botão "Baixar" na página do vídeo para salvá-lo em seu dispositivo. Você pode assistir offline mesmo sem conexão com a internet.',
  },
  {
    question: 'Quais formatos de vídeo são suportados?',
    answer:
      'Suportamos MP4, WebM e HLS. A maioria dos navegadores e aplicativos modernos é compatível.',
  },
  {
    question: 'Como mudo de plano?',
    answer:
      'Acesse o menu "Planos", selecione o plano desejado e clique em "Escolher plano". A mudança será refletida no próximo ciclo de cobrança.',
  },
  {
    question: 'Há uma versão gratuita?',
    answer:
      'Nós oferecemos a opção de visualizar o catálogo gratuitamente com limitações. Para acesso completo, escolha um dos nossos planos pagos.',
  },
  {
    question: 'Posso usar minha conta em vários dispositivos?',
    answer:
      'Sim! Você pode fazer login em até 4 dispositivos simultaneamente com a mesma conta.',
  },
];

export const HelpScreen = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleFAQ = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const handleEmailSupport = () => {
    Linking.openURL('mailto:support@ultravision.com');
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Olá, preciso de ajuda com minha conta UltraVision');
    Linking.openURL(`whatsapp://send?text=${message}&phone=5585987654321`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Central de Ajuda</Text>
          <Text style={styles.subtitle}>Respostas às perguntas frequentes</Text>
        </View>

        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>Precisa de ajuda urgente?</Text>
          <View style={styles.contactButtons}>
            <TouchableOpacity
              style={styles.contactButton}
              onPress={handleEmailSupport}
            >
              <MaterialIcons name="email" size={24} color="#4F46E5" />
              <Text style={styles.contactButtonText}>Email</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.contactButton}
              onPress={handleWhatsApp}
            >
              <MaterialIcons name="chat" size={24} color="#25D366" />
              <Text style={styles.contactButtonText}>WhatsApp</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.faqSection}>
          <Text style={styles.faqTitle}>Perguntas Frequentes</Text>
          {faqs.map((faq, index) => (
            <TouchableOpacity
              key={index}
              style={styles.faqItem}
              onPress={() => toggleFAQ(index)}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQuestion} numberOfLines={2}>
                  {faq.question}
                </Text>
                <MaterialIcons
                  name={expandedIndex === index ? 'expand-less' : 'expand-more'}
                  size={24}
                  color="#4F46E5"
                />
              </View>
              {expandedIndex === index && (
                <Text style={styles.faqAnswer}>{faq.answer}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoSection}>
          <MaterialIcons name="info" size={24} color="#4F46E5" />
          <Text style={styles.infoText}>
            Versão do App: 1.0.0
          </Text>
          <Text style={styles.infoText}>
            Para mais informações, visite nosso site: ultravision.com
          </Text>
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  contactSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  contactButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  contactButton: {
    flex: 1,
    backgroundColor: '#1F2937',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
  },
  faqSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  faqTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  faqItem: {
    backgroundColor: '#1F2937',
    borderRadius: 8,
    marginBottom: 12,
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
  },
  faqAnswer: {
    fontSize: 13,
    color: '#D1D5DB',
    paddingHorizontal: 16,
    paddingBottom: 16,
    lineHeight: 20,
  },
  infoSection: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    alignItems: 'center',
  },
  infoText: {
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
});
