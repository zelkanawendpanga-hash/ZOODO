import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ExploreScreen() {
  const features = [
    {
      icon: '🚕',
      title: 'Commande facile',
      description: 'Commandez un taxi en quelques secondes depuis votre téléphone',
    },
    {
      icon: '📍',
      title: 'Suivi en temps réel',
      description: 'Suivez votre course et votre chauffeur en temps réel',
    },
    {
      icon: '💰',
      title: 'Paiement sécurisé',
      description: 'Payez facilement avec Mobile Money ou espèces',
    },
    {
      icon: '⭐',
      title: 'Chauffeurs notés',
      description: 'Nos chauffeurs sont sélectionnés et notés par les clients',
    },
    {
      icon: '🔒',
      title: 'Sécurité garantie',
      description: 'Partagez votre trajet avec vos proches pour plus de sécurité',
    },
    {
      icon: '🌍',
      title: 'Disponible partout',
      description: 'Service disponible dans les principales villes du Burkina Faso',
    },
  ];

  const faqs = [
    {
      question: 'Comment commander un taxi ?',
      answer: 'Ouvrez l\'onglet "Home", entrez votre adresse de départ et d\'arrivée, puis appuyez sur "Commander Zoodo".',
    },
    {
      question: 'Quels sont les modes de paiement ?',
      answer: 'Nous acceptons Orange Money, Moov Money et les paiements en espèces.',
    },
    {
      question: 'Puis-je annuler une course ?',
      answer: 'Oui, vous pouvez annuler une course avant que le chauffeur ne l\'accepte sans frais.',
    },
    {
      question: 'Comment contacter le support ?',
      answer: 'Contactez-nous via support@zoodo.bf ou appelez le +226 70 00 00 00.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <ThemedText type="title" style={styles.title}>À propos de Zoodo</ThemedText>
          <ThemedText style={styles.subtitle}>Votre service de taxi de confiance au Burkina Faso</ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Nos fonctionnalités</ThemedText>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureCard}>
              <Text style={styles.featureIcon}>{feature.icon}</Text>
              <ThemedText style={styles.featureTitle}>{feature.title}</ThemedText>
              <ThemedText style={styles.featureDescription}>{feature.description}</ThemedText>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Questions fréquentes</ThemedText>
          {faqs.map((faq, index) => (
            <View key={index} style={styles.faqCard}>
              <ThemedText style={styles.faqQuestion}>❓ {faq.question}</ThemedText>
              <ThemedText style={styles.faqAnswer}>💡 {faq.answer}</ThemedText>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Contactez-nous</ThemedText>
          <View style={styles.contactCard}>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>📧</Text>
              <ThemedText style={styles.contactText}>support@zoodo.bf</ThemedText>
            </View>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>📞</Text>
              <ThemedText style={styles.contactText}>+226 70 00 00 00</ThemedText>
            </View>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>📍</Text>
              <ThemedText style={styles.contactText}>Ouagadougou, Burkina Faso</ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <ThemedText style={styles.footerText}>Zoodo Taxi © 2026</ThemedText>
          <ThemedText style={styles.footerSubtext}>Le taxi burkinabè moderne</ThemedText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    marginBottom: 25,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  featureCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  faqCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  contactCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  contactIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  contactText: {
    fontSize: 16,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#999',
  },
});
