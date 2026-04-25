import { StatusBar } from 'expo-status-bar';
import React, { useState, useMemo } from 'react';
import { StyleSheet, View, useWindowDimensions, TouchableWithoutFeedback } from 'react-native';
import { Sidebar } from './src/components/Sidebar';
import { Editor } from './src/components/Editor';
import { AgentPanel } from './src/components/AgentPanel';
import { BottomBar } from './src/components/BottomBar';
import { ExportOverlay } from './src/components/ExportOverlay';
import { theme } from './src/styles/theme';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const [isSidebarOpen, setSidebarOpen] = useState(!isMobile);
  const [isAgentOpen, setAgentOpen] = useState(false);
  const [activeFile, setActiveFile] = useState('app_card_view.js');
  const [activeView, setActiveView] = useState<'explorer' | 'search' | 'terminal'>('explorer');
  const [insertedCode, setInsertedCode] = useState('');
  const [isExportVisible, setExportVisible] = useState(false);

  const handleInsertCode = (code: string) => {
    setInsertedCode(prev => prev + '\n' + code);
    if (isMobile) setAgentOpen(false); // Close panel after insertion to see code
  };

  const currentContent = useMemo(() => {
     const initialCode = `import { puoter } from 'level';\nconst default() {\n  return (\n    <View>\n      <Text>Editing: ${activeFile}</Text>\n    </View>\n  );\n}`;
     return initialCode + (insertedCode ? `\n\n// Inserted by AI:\n${insertedCode}` : '');
  }, [activeFile, insertedCode]);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
    if (isMobile && !isSidebarOpen) setAgentOpen(false); // Auto-close agent if opening sidebar
  };

  const toggleAgent = () => {
    setAgentOpen(!isAgentOpen);
    if (isMobile && !isAgentOpen) setSidebarOpen(false); // Auto-close sidebar if opening agent
  };

  const closePanels = () => {
    if (isMobile) {
      setSidebarOpen(false);
      setAgentOpen(false);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="light" />
        <View style={styles.mainContainer}>
          <TouchableWithoutFeedback onPress={closePanels}>
            <View style={styles.editorWrapper}>
                <Editor 
                fileName={activeFile} 
                insertedCode={insertedCode} 
                onExport={() => setExportVisible(true)} 
                />
            </View>
          </TouchableWithoutFeedback>

          {isSidebarOpen && activeView === 'explorer' && (
            <Sidebar activeFile={activeFile} onFileSelect={(file) => {
                setActiveFile(file);
                if (isMobile) setSidebarOpen(false);
            }} />
          )}
          
          {isAgentOpen && (
            <AgentPanel 
              onClose={() => setAgentOpen(false)} 
              onInsertCode={handleInsertCode}
            />
          )}

          {/* Overlay to dim background when panel is open on mobile */}
          {isMobile && (isSidebarOpen || isAgentOpen) && (
              <TouchableWithoutFeedback onPress={closePanels}>
                  <View style={styles.dimOverlay} />
              </TouchableWithoutFeedback>
          )}
        </View>
        <BottomBar 
          isSidebarOpen={isSidebarOpen}
          isAgentOpen={isAgentOpen}
          activeTab={activeView}
          onToggleSidebar={toggleSidebar}
          onToggleAgent={toggleAgent}
          setActiveView={setActiveView}
        />

        <ExportOverlay 
          visible={isExportVisible}
          onClose={() => setExportVisible(false)}
          fileName={activeFile}
          content={currentContent}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  mainContainer: {
    flex: 1,
    flexDirection: 'row', 
    backgroundColor: theme.colors.background,
  },
  editorWrapper: {
    flex: 1,
    zIndex: 1,
  },
  dimOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 50,
  }
});
