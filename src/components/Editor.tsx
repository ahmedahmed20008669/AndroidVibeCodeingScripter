import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Cloud, Share } from 'lucide-react-native';
import { theme } from '../styles/theme';

interface EditorProps {
    fileName: string;
    insertedCode: string;
    onExport: () => void;
}

export const Editor = ({ fileName, insertedCode, onExport }: EditorProps) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const initialCode = `import { puoter } from 'level';\nconst default() {\n  return (\n    <View>\n      <Text>Editing: ${fileName}</Text>\n    </View>\n  );\n}`;

  const currentCode = initialCode + (insertedCode ? `\n\n// Inserted by AI:\n${insertedCode}` : '');

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabScroll}>
            <View style={styles.tabRow}>
                <Text style={[styles.tab, styles.activeTab]}>{fileName}</Text>
                <Text style={styles.tab}>style.css</Text>
                <Text style={styles.tab}>README.md</Text>
            </View>
        </ScrollView>
        <View style={styles.headerIcons}>
            {!isMobile && (
                <TouchableOpacity style={styles.headerIcon}>
                    <Cloud color={theme.colors.primary} size={18} />
                </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.headerIcon} onPress={onExport}>
                <Share color={theme.colors.primary} size={18} />
            </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.codeContainer}>
        {currentCode.split('\n').map((line, i) => (
            <View key={i} style={[styles.line, i === 4 && styles.activeLine]}>
              <Text style={styles.lineNumber}>{i + 1}</Text>
              <Text style={styles.code} numberOfLines={1}>
                {line.startsWith('import') ? <Text style={styles.keyword}>{line.split(' ')[0]}</Text> : ''}
                {line.startsWith('import') ? line.substring(line.indexOf(' ')) : line}
              </Text>
            </View>
        ))}
        
        {/* Quick action bar only on mobile or if needed */}
        {isMobile && (
            <View style={styles.quickActionBar}>
                <Text style={styles.quickActionText}>{'{ } [ ] ( ) ; =>'}</Text>
            </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  tabScroll: {
    flex: 1,
  },
  tabRow: {
    flexDirection: 'row',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 8,
  },
  headerIcon: {
    padding: 10,
    marginLeft: 4,
  },
  tab: {
    color: theme.colors.textDim,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    fontSize: 13,
  },
  activeTab: {
    color: theme.colors.primary,
    borderBottomWidth: 2,
    borderBottomColor: theme.colors.primary,
  },
  codeContainer: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
  },
  line: {
    flexDirection: 'row',
    paddingVertical: 2,
  },
  activeLine: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  lineNumber: {
    color: theme.colors.textDim,
    fontFamily: theme.typography.code,
    width: 35,
    textAlign: 'right',
    paddingRight: 8,
    fontSize: 12,
    opacity: 0.5,
  },
  code: {
    color: theme.colors.codeText,
    fontFamily: theme.typography.code,
    fontSize: 13,
    flex: 1,
  },
  keyword: { color: theme.colors.keyword },
  
  quickActionBar: {
    marginVertical: 20,
    marginHorizontal: 20,
    backgroundColor: theme.colors.surface,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  quickActionText: {
    color: theme.colors.text,
    fontFamily: theme.typography.code,
    fontSize: 14,
    letterSpacing: 3,
  }
});
