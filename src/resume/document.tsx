import path from 'node:path'
import {
  Document,
  Font,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer'
import type { Resume, ResumeEntry, ResumeSection } from '@/data/resume'

const font = (file: string) =>
  path.join(process.cwd(), 'src/resume/fonts', file)

Font.register({
  family: 'Latin Modern',
  fonts: [
    { src: font('lmroman10-regular.otf') },
    { src: font('lmroman10-bold.otf'), fontWeight: 'bold' },
    { src: font('lmroman10-italic.otf'), fontStyle: 'italic' },
  ],
})
Font.registerHyphenationCallback((word) => [word])

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Latin Modern',
    fontSize: 10,
    lineHeight: 1.2,
    paddingHorizontal: 36,
    paddingVertical: 25,
  },
  name: {
    fontSize: 17,
    lineHeight: 1.2,
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  contact: {
    fontSize: 9,
    lineHeight: 1.2,
    textAlign: 'center',
    marginBottom: 3,
  },
  heading: { fontSize: 12, lineHeight: 1.2, fontWeight: 'bold', marginTop: 5 },
  rule: {
    borderBottomWidth: 0.4,
    borderBottomColor: '#000',
    marginTop: 1,
    marginBottom: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  bold: { fontWeight: 'bold' },
  italic: { fontStyle: 'italic' },
  small: { fontSize: 9, lineHeight: 1.2 },
  link: { color: '#000', textDecoration: 'none' },
  entry: { marginBottom: 3 },
  bullets: { marginTop: 1.5 },
  bullet: { flexDirection: 'row' },
  dot: { width: 11.5, paddingLeft: 2 },
  bulletText: { flex: 1, textAlign: 'justify' },
  paragraph: { textAlign: 'justify' },
})

const TOKEN = /(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/

function Rich({ children }: { children: string }) {
  return children
    .replace(/'/g, '\u2019')
    .split(TOKEN)
    .map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link) {
        return (
          <Link key={i} src={link[2]} style={styles.link}>
            {link[1]}
          </Link>
        )
      }
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <Text key={i} style={styles.bold}>
            {part.slice(2, -2)}
          </Text>
        )
      }
      return part
    })
}

function Bullets({ items }: { items: string[] }) {
  return (
    <View style={styles.bullets}>
      {items.map((item) => (
        <View key={item} style={styles.bullet}>
          <Text style={styles.dot}>{'• '}</Text>
          <Text style={styles.bulletText}>
            <Rich>{item}</Rich>
          </Text>
        </View>
      ))}
    </View>
  )
}

function Entry({ entry }: { entry: ResumeEntry }) {
  return (
    <View style={styles.entry}>
      <View style={styles.row}>
        <Text style={styles.bold}>
          <Rich>{entry.title}</Rich>
        </Text>
        <Text style={styles.small}>{entry.aside}</Text>
      </View>
      {(entry.role || entry.dates) && (
        <View style={styles.row}>
          <Text style={styles.italic}>{entry.role}</Text>
          <Text style={[styles.small, styles.italic]}>{entry.dates}</Text>
        </View>
      )}
      {entry.bullets && <Bullets items={entry.bullets} />}
    </View>
  )
}

function Section({ section }: { section: ResumeSection }) {
  return (
    <View>
      <Text style={styles.heading}>{section.heading}</Text>
      <View style={styles.rule} />
      {section.text && (
        <Text style={styles.paragraph}>
          <Rich>{section.text}</Rich>
        </Text>
      )}
      {section.entries?.map((entry) => (
        <Entry key={entry.title} entry={entry} />
      ))}
      {section.bullets && <Bullets items={section.bullets} />}
      {section.note && (
        <Text style={[styles.paragraph, styles.small]}>
          <Rich>{section.note}</Rich>
        </Text>
      )}
    </View>
  )
}

export default function ResumeDocument({ resume }: { resume: Resume }) {
  return (
    <Document title={`${resume.name}: Resume`} author={resume.name}>
      <Page size="LETTER" style={styles.page}>
        <Text style={styles.name}>{resume.name}</Text>
        <Text style={styles.contact}>
          <Rich>{resume.contact.join('  ·  ')}</Rich>
        </Text>
        {resume.sections.map((section) => (
          <Section key={section.heading} section={section} />
        ))}
      </Page>
    </Document>
  )
}
