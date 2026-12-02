import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FileText, ShieldCheck } from 'lucide-react-native';
import { AppModal } from '../../../components/ui/AppModal';
import { colors } from '../../../theme/colors';

export type LegalTab = 'privacy' | 'terms';

interface LegalPolicyModalProps {
  visible: boolean;
  initialTab?: LegalTab;
  onClose: () => void;
}

const PRIVACY_SECTIONS = [
  {
    title: '1. Account & Identity Information',
    collected: 'Full Name, Email Address, Phone Number, Account Role (Buyer, Seller, Courier, or Promoter), and Encrypted Password.',
    why: 'Used to create and secure your LinkUp account, authenticate logins (including optional admin 2FA), display your contact name on orders/deliveries, and send critical order, payment, and security notifications.',
  },
  {
    title: '2. Delivery Addresses & Location Data',
    collected: 'Street Address, Landmarks, City, Delivery Zone, and GPS Coordinates (Latitude/Longitude) when you tap Detect Address or go online as a courier.',
    why: 'Used to match you with nearby marketplace products, compute accurate road distances and delivery fees for Send Package orders, dispatch the closest available courier, and power live route tracking.',
  },
  {
    title: '3. Seller & Courier KYC Verification',
    collected: 'National Identification Number (NIN), Date of Birth, Passport Photograph, and Government ID Card Image (plus residential address).',
    why: 'Required strictly for Sellers and Logistics Couriers to verify real-world identity, prevent fraud or counterfeit listings, protect buyer escrow funds, and maintain a trusted marketplace.',
  },
  {
    title: '4. Financial, Bank & Payment Details',
    collected: 'Paystack Payment References, LinkUp Wallet & Escrow Balances, Bank Name, 10-Digit NUBAN Account Number, and Account Holder Name.',
    why: 'Used to process checkout payments via Paystack, hold funds safely in LinkUp Escrow until delivery confirmation, calculate commissions/delivery cuts, and disburse withdrawals to your verified Nigerian bank account.',
  },
  {
    title: '5. Photos, Media & Support Messages',
    collected: 'Product Photos uploaded by sellers, KYC document photos, and messages or attachments sent in Order Chat or Support.',
    why: 'Used to display marketplace listings, review KYC applications, and resolve buyer-seller-courier disputes fairly.',
  },
  {
    title: '6. Device & Notification Tokens',
    collected: 'Expo Push Notification Token, Device Platform (iOS/Android/Web), and in-app sound preferences.',
    why: 'Used to deliver real-time push alerts for incoming orders, courier dispatch broadcasts, payout approvals, and chat replies.',
  },
  {
    title: '7. Data Sharing, Security & Your Rights',
    collected: 'We never sell your personal data.',
    why: 'Your delivery contact details are shared only with the seller/courier fulfilling your active order, and payment details are processed securely through Paystack. You may update your profile or request account/data deletion at any time via Support or support@linkupng.com.',
  },
];

const TERMS_SECTIONS = [
  {
    title: '1. Platform & Escrow Protection',
    body: 'LinkUp Global connects buyers, verified sellers, independent couriers, and affiliate promoters. Marketplace checkout payments are held in LinkUp Escrow and released to sellers and couriers only after delivery is completed/confirmed or the escrow window elapses without an open dispute.',
  },
  {
    title: '2. Buyer Responsibilities',
    body: 'Buyers must provide accurate delivery addresses, reachable phone numbers, and inspect packages upon delivery. Any damaged, missing, or wrong item must be reported through the Order Issue/Dispute flow before escrow release.',
  },
  {
    title: '3. Seller & KYC Obligations',
    body: 'Sellers must complete KYC verification, list accurate product descriptions, pricing, and stock counts, and hand over paid orders promptly to assigned couriers. Prohibited, illegal, or counterfeit goods are strictly forbidden and result in immediate suspension.',
  },
  {
    title: '4. Logistics Courier & Send Package Rules',
    body: 'Couriers must complete KYC verification, handle parcels with care, and update mission statuses honestly at pickup and drop-off. Senders must declare fragile items accurately and must not ship hazardous, illegal, or prohibited materials.',
  },
  {
    title: '5. Commissions, Delivery Fees & Withdrawals',
    body: 'Marketplace prices include the active platform commission configured in LinkUp fee settings. Send Package fees are calculated from base tariff, verified route distance, weight, and fragile protection. Wallet withdrawals are subject to the active system processing fee, which is refunded in full if a pending withdrawal is rejected.',
  },
  {
    title: '6. Account Termination & Updates',
    body: 'LinkUp may suspend accounts involved in fraud, chargeback abuse, off-platform bypass attempts, or policy violations. Continued use of the app constitutes acceptance of updated Terms & Privacy disclosures.',
  },
];

export function LegalPolicyModal({
  visible,
  initialTab = 'privacy',
  onClose,
}: LegalPolicyModalProps) {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  useEffect(() => {
    if (visible) {
      setActiveTab(initialTab);
    }
  }, [visible, initialTab]);

  return (
    <AppModal
      visible={visible}
      onClose={onClose}
      title={activeTab === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
      subtitle="LinkUp Global Marketplace & Logistics"
      primaryButton={{ label: 'I Understand', onPress: onClose }}
    >
      {/* Tab Switcher */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'privacy' && styles.tabBtnActive]}
          onPress={() => setActiveTab('privacy')}
          activeOpacity={0.8}
        >
          <ShieldCheck size={14} color={activeTab === 'privacy' ? '#ffffff' : '#64748b'} />
          <Text style={[styles.tabText, activeTab === 'privacy' && styles.tabTextActive]}>
            Privacy Policy
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'terms' && styles.tabBtnActive]}
          onPress={() => setActiveTab('terms')}
          activeOpacity={0.8}
        >
          <FileText size={14} color={activeTab === 'terms' ? '#ffffff' : '#64748b'} />
          <Text style={[styles.tabText, activeTab === 'terms' && styles.tabTextActive]}>
            Terms & Conditions
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'privacy' ? (
        <View style={styles.listWrap}>
          <Text style={styles.introText}>
            This Privacy Policy explains every category of information LinkUp collects and the exact reason we collect it.
          </Text>
          {PRIVACY_SECTIONS.map((sec) => (
            <View key={sec.title} style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>{sec.title}</Text>
              <Text style={styles.subLabel}>WHAT WE COLLECT</Text>
              <Text style={styles.bodyText}>{sec.collected}</Text>
              <Text style={[styles.subLabel, { marginTop: 8 }]}>WHY WE COLLECT IT</Text>
              <Text style={styles.bodyText}>{sec.why}</Text>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.listWrap}>
          <Text style={styles.introText}>
            By creating or signing in to a LinkUp Global account, you agree to the following marketplace, delivery, and escrow terms.
          </Text>
          {TERMS_SECTIONS.map((sec) => (
            <View key={sec.title} style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>{sec.title}</Text>
              <Text style={styles.bodyText}>{sec.body}</Text>
            </View>
          ))}
        </View>
      )}
    </AppModal>
  );
}

const styles = StyleSheet.create({
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 4,
    gap: 6,
    marginBottom: 14,
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 9,
    borderRadius: 9,
  },
  tabBtnActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748b',
  },
  tabTextActive: {
    color: '#ffffff',
    fontWeight: '800',
  },
  listWrap: {
    gap: 10,
    paddingBottom: 8,
  },
  introText: {
    fontSize: 12.5,
    lineHeight: 18,
    color: '#475569',
    fontWeight: '500',
    marginBottom: 2,
  },
  sectionCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
  },
  subLabel: {
    fontSize: 9.5,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 0.7,
    marginBottom: 2,
  },
  bodyText: {
    fontSize: 12,
    lineHeight: 17.5,
    color: '#334155',
  },
});

