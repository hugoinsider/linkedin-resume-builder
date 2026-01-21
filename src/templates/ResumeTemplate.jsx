import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Helvetica',
  },
  // Barra Lateral - Estética Dark do Site
  sidebar: {
    width: '32%',
    backgroundColor: '#020617',
    color: '#FFFFFF',
    padding: 25,
    height: '100%',
  },
  // Conteúdo Principal - Foco em Leitura (ATS Friendly)
  main: {
    width: '68%',
    padding: 35,
  },
  // Tipografia e Elementos
  name: { fontSize: 24, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 4 },
  headline: { fontSize: 10, color: '#94a3b8', marginBottom: 20, lineHeight: 1.4 },
  
  sectionTitleSide: { 
    fontSize: 11, fontWeight: 'bold', color: '#3b82f6', 
    marginTop: 20, marginBottom: 10, borderBottom: '0.5pt solid #1e293b', paddingBottom: 3 
  },
  sectionTitleMain: { 
    fontSize: 13, fontWeight: 'bold', color: '#020617', 
    marginTop: 15, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 
  },
  
  contactItem: { fontSize: 9, marginBottom: 6, color: '#cbd5e1' },
  
  skillCategory: { fontSize: 9, fontWeight: 'bold', color: '#60a5fa', marginTop: 8, marginBottom: 4 },
  skillTag: { 
    fontSize: 8, backgroundColor: '#1e293b', color: '#f8fafc', 
    padding: '3 6', borderRadius: 3, marginBottom: 3 
  },
  
  expItem: { marginBottom: 15 },
  role: { fontSize: 11, fontWeight: 'bold', color: '#0f172a' },
  company: { fontSize: 9, color: '#3b82f6', marginBottom: 4 },
  summary: { fontSize: 9, color: '#475569', lineHeight: 1.5, marginBottom: 15 },
  bullet: { fontSize: 9, color: '#334155', marginLeft: 8, marginBottom: 2 },
  
  educationItem: { marginBottom: 8 },
  eduDegree: { fontSize: 10, fontWeight: 'bold', color: '#1e293b' },
  eduInfo: { fontSize: 8, color: '#64748b' },
  
  langItem: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  langName: { fontSize: 9, color: '#cbd5e1' },
  langLevel: { fontSize: 8, color: '#94a3b8' }
});

export const ResumeTemplate = ({ data }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      
      {/* COLUNA ESQUERDA (SIDEBAR) */}
      <View style={styles.sidebar}>
        <Text style={styles.name}>{data.profile.name}</Text>
        <Text style={styles.headline}>{data.profile.headline}</Text>

        <Text style={styles.sectionTitleSide}>CONTATO</Text>
        <Text style={styles.contactItem}>📍 {data.profile.location}</Text>
        <Text style={styles.contactItem}>✉️ {data.profile.contact.email}</Text>
        <Text style={styles.contactItem}>🔗 linkedin.com/in/hugoinsider</Text>

        <Text style={styles.sectionTitleSide}>COMPETÊNCIAS</Text>
        <Text style={styles.skillCategory}>Técnicas</Text>
        {data.skills.technical.map((s, i) => <Text key={i} style={styles.skillTag}>• {s}</Text>)}
        
        <Text style={styles.skillCategory}>Ferramentas</Text>
        {data.skills.tools.map((s, i) => <Text key={i} style={styles.skillTag}>• {s}</Text>)}

        <Text style={styles.sectionTitleSide}>IDIOMAS</Text>
        {data.languages.map((l, i) => (
          <View key={i} style={styles.langItem}>
            <Text style={styles.langName}>{l.language}</Text>
            <Text style={styles.langLevel}>{l.level}</Text>
          </View>
        ))}
      </View>

      {/* COLUNA DIREITA (MAIN) */}
      <View style={styles.main}>
        <Text style={styles.sectionTitleMain}>Resumo Executivo</Text>
        <Text style={styles.summary}>{data.profile.summary}</Text>

        <Text style={styles.sectionTitleMain}>Experiência Profissional</Text>
        {data.experience.map((exp, i) => (
          <View key={i} style={styles.expItem}>
            <Text style={styles.role}>{exp.role}</Text>
            <Text style={styles.company}>{exp.company} | {exp.period}</Text>
            {exp.achievements.map((ach, j) => (
              <Text key={j} style={styles.bullet}>• {ach}</Text>
            ))}
          </View>
        ))}

        <Text style={styles.sectionTitleMain}>Formação Acadêmica</Text>
        {data.education.map((edu, i) => (
          <View key={i} style={styles.educationItem}>
            <Text style={styles.eduDegree}>{edu.degree}</Text>
            <Text style={styles.eduInfo}>{edu.institution} | {edu.period}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitleMain}>Certificações & Projetos</Text>
        {data.certifications.map((cert, i) => (
          <Text key={i} style={styles.bullet}>• {cert.name} ({cert.year})</Text>
        ))}
      </View>

    </Page>
  </Document>
);