import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Folder, ChevronRight, ChevronDown, FileCode } from 'lucide-react-native';
import { theme } from '../styles/theme';

interface SidebarProps {
    onFileSelect: (fileName: string) => void;
    activeFile: string;
}

export const Sidebar = ({ onFileSelect, activeFile }: SidebarProps) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const files = [
      { name: 'app_card_view.js', type: 'file' },
      { name: 'App.js', type: 'file' },
      { name: 'styles.css', type: 'file' },
      { name: 'README.md', type: 'file' },
  ];

  return (
    <View style={[styles.container, isMobile && styles.mobileContainer]}>
      <Text style={styles.headerTitle}>PROJECT:</Text>
      <Text style={styles.projectName}>android-vibe-codeing</Text>
      
      <View style={styles.tree}>
        <View style={styles.folderRow}>
          <ChevronRight color={theme.colors.textDim} size={16} />
          <Folder color={theme.colors.textDim} size={16} style={styles.icon} />
          <Text style={styles.folderText}>assets/</Text>
        </View>
        <View style={styles.folderRow}>
          <ChevronDown color={theme.colors.textDim} size={16} />
          <Folder color={theme.colors.textDim} size={16} style={styles.icon} />
          <Text style={styles.folderText}>components/</Text>
        </View>
        
        {files.map(file => (
            <TouchableOpacity 
                key={file.name}
                style={[styles.fileRow, activeFile === file.name && styles.activeFileRow]}
                onPress={() => onFileSelect(file.name)}
            >
                <FileCode color={activeFile === file.name ? theme.colors.primary : theme.colors.textDim} size={14} style={{marginRight: 8}}/>
                <Text style={[styles.fileText, activeFile === file.name && styles.activeFileText]}>
                    {file.name}
                </Text>
            </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 250,
    backgroundColor: theme.colors.panelBackground,
    borderRightWidth: 1,
    borderRightColor: theme.colors.border,
    padding: theme.spacing.md,
  },
  mobileContainer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 100,
    width: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  headerTitle: {
    color: theme.colors.textDim,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  projectName: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
    marginBottom: theme.spacing.lg,
  },
  tree: {
    marginTop: theme.spacing.sm,
  },
  folderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
    opacity: 0.7,
  },
  icon: {
    marginHorizontal: 8,
  },
  folderText: {
    color: theme.colors.text,
    fontSize: 14,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 24,
    paddingVertical: 12, // Increased for touch targets
    borderRadius: theme.borderRadius.sm,
    marginBottom: 2,
  },
  activeFileRow: {
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
  },
  fileText: {
    color: theme.colors.textDim,
    fontSize: 13,
  },
  activeFileText: {
    color: theme.colors.primary,
    fontWeight: '600',
  }
});
