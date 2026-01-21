import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 30, backgroundColor: '#FFFFFF' },
  header: { marginBottom: 20, borderBottom: '2pt solid #0073b1', paddingBottom: 10 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#1a1a1a' },
  sectionTitle: { fontSize: 14, color: '#0073b1', marginTop: 15, marginBottom: 5, fontWeight: 'bold' },
  item: { marginBottom: 10 },
  jobTitle: { fontSize: 12, fontWeight: 'bold' },
  text: { fontSize: 10, lineHeight: 1.5, color: '#333' }
});

export const ModernTemplate = ({ data }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>{data.name}</Text>
        <Text style={styles.text}>{data.email} | {data.location}</Text>
      </View>
      
      <Text style={styles.sectionTitle}>EXPERIÊNCIA</Text>
      {data.experience.map((exp, i) => (
        <View key={i} style={styles.item}>
          <Text style={styles.jobTitle}>{exp.role} @ {exp.company}</Text>
          <Text style={styles.text}>{exp.description}</Text>
        </View>
      ))}
    </Page>
  </Document>
);