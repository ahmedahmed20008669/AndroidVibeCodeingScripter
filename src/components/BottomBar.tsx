import React from 'react';
import { View, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
import { Folder, Search, Terminal, Sparkles } from 'lucide-react-native';
import { theme } from '../styles/theme';

interface BottomBarProps {
  onToggleSidebar: () => void;
  onToggleAgent: () => void;
  isSidebarOpen: boolean;
  isAgentOpen: boolean;
  activeTab: 'explorer' | 'search' | 'terminal';
  setActiveView: (view: 'explorer' | 'search' | 'terminal') => void;
}

export const BottomBar = ({ 
  onToggleSidebar, 
  onToggleAgent, 
  isSidebarOpen, 
  isAgentOpen,
  activeTab,
  setActiveView
}: BottomBarProps) => {

  const handleActionClick = (view: 'search' | 'terminal') => {
    setActiveView(view);
    if (Platform.OS === 'web') {
        console.log(`${view} view activated (Mock)`);
    } else {
        Alert.alert('Info', `${view} view is coming soon in the next update!`);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconButton}>
        <Sparkles color={theme.colors.primary} size={24} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.iconButton, isSidebarOpen && activeTab === 'explorer' && styles.activeButton]}
        onPress={() => {
            setActiveView('explorer');
            onToggleSidebar();
        }}
      >
        <Folder color={theme.colors.primary} size={24} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.iconButton, activeTab === 'search' && styles.activeButton]}
        onPress={() => handleActionClick('search')}
      >
        <Search color={theme.colors.textDim} size={24} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.iconButton, activeTab === 'terminal' && styles.activeButton]}
        onPress={() => handleActionClick('terminal')}
      >
        <Terminal color={theme.colors.textDim} size={24} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.iconButton, isAgentOpen && styles.activeButton]}
        onPress={onToggleAgent}
      >
        <Sparkles color={theme.colors.primary} size={24} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingVertical: theme.spacing.sm,
    paddingBottom: 24,
  },
  iconButton: {
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  activeButton: {
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
  }
});
