import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Platform } from 'react-native';
import { Download, Share2, X, FileJson, FileCode, FileText } from 'lucide-react-native';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';
import { theme } from '../styles/theme';

interface ExportOverlayProps {
  visible: boolean;
  onClose: () => void;
  fileName: string;
  content: string;
}

export const ExportOverlay = ({ visible, onClose, fileName, content }: ExportOverlayProps) => {
  const formats = [
    { name: 'JavaScript', ext: '.js', icon: <FileCode color="#F7DF1E" size={24} /> },
    { name: 'Python', ext: '.py', icon: <FileCode color="#3776AB" size={24} /> },
    { name: 'Java', ext: '.java', icon: <FileCode color="#007396" size={24} /> },
    { name: 'Plain Text', ext: '.txt', icon: <FileText color={theme.colors.textDim} size={24} /> },
  ];

  const handleExport = async (ext: string) => {
    const baseName = fileName.split('.')[0];
    const fullFileName = `${baseName}${ext}`;

    if (Platform.OS === 'web') {
      // Use browser download logic
      const element = document.createElement('a');
      const file = new Blob([content], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = fullFileName;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } else {
      // Use native sharing logic
      try {
          const fileUri = `${FileSystem.cacheDirectory}${fullFileName}`;
          await FileSystem.writeAsStringAsync(fileUri, content);
          if (await Sharing.isAvailableAsync()) {
            await Sharing.shareAsync(fileUri);
          }
      } catch (e) {
          console.error("Export failed:", e);
      }
    }
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>Export File</Text>
            <TouchableOpacity onPress={onClose}>
              <X color={theme.colors.textDim} size={20} />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.subtitle}>Choose your preferred format for "{fileName}"</Text>
          
          <View style={styles.formatList}>
            {formats.map(f => (
              <TouchableOpacity 
                key={f.ext} 
                style={styles.formatItem}
                onPress={() => handleExport(f.ext)}
              >
                <View style={styles.iconContainer}>{f.icon}</View>
                <View>
                  <Text style={styles.formatName}>{f.name}</Text>
                  <Text style={styles.formatExt}>{f.ext}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    width: 320,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  title: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    color: theme.colors.textDim,
    fontSize: 14,
    marginBottom: theme.spacing.lg,
  },
  formatList: {
    gap: 12,
  },
  formatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
    padding: 12,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  iconContainer: {
    marginRight: 16,
  },
  formatName: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  formatExt: {
    color: theme.colors.textDim,
    fontSize: 12,
  }
});
