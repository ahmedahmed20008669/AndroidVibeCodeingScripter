import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, useWindowDimensions, ActivityIndicator } from 'react-native';
import { User, Sparkles, X, Copy, Download, CheckCircle } from 'lucide-react-native';
import * as Clipboard from 'expo-clipboard';
import { theme } from '../styles/theme';
import { llamaManager } from '../models/LlamaManager';

interface AgentPanelProps {
    onClose: () => void;
    onInsertCode: (code: string) => void;
}

export const AgentPanel = ({ onClose, onInsertCode }: AgentPanelProps) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<{role: 'user'|'agent', text: string, code?: string}[]>([
    { role: 'agent', text: 'Hello! I am Vibe AI. I can help you write code for your Android project.' }
  ]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isModelReady, setIsModelReady] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  useEffect(() => {
    checkModel();
  }, []);

  const checkModel = async () => {
    const ready = await llamaManager.isModelDownloaded();
    setIsModelReady(ready);
    if (ready) await llamaManager.initModel();
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
        await llamaManager.downloadModel((p) => setDownloadProgress(p));
        await checkModel();
    } catch (e) {
        alert("Failed to download model. Check your connection.");
    } finally {
        setIsDownloading(false);
    }
  };

  const handleSend = async () => {
    if (!prompt.trim() || isGenerating) return;
    
    if (!isModelReady && prompt.toLowerCase().includes('generate')) {
        alert("Please download the Gemma model first to use the AI scripter!");
        return;
    }

    const userMessage = prompt;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setPrompt('');
    setIsGenerating(true);

    try {
      let responseText = "I analyze your prompt. (Real LLM requires Android/iOS)";
      let extractedCode = "";

      if (userMessage.toLowerCase().includes('button')) {
          responseText = "Sure! Here is a modern styled button component using React Native and your theme:";
          extractedCode = "const VibeButton = ({ label, onPress }) => (\n  <TouchableOpacity \n    style={{ backgroundColor: theme.colors.primary, padding: 12, borderRadius: 8 }}\n    onPress={onPress}\n  >\n    <Text style={{ color: '#000', fontWeight: 'bold' }}>{label}</Text>\n  </TouchableOpacity>\n);";
      }

      // Try actual LLM
      try {
        const rawResponse = await llamaManager.generate(userMessage);
        if (rawResponse && !rawResponse.includes('Web Preview')) {
            responseText = rawResponse;
            const match = rawResponse.match(/```(?:javascript|js|typescript|ts)?\s*([\s\S]*?)```/);
            if (match) extractedCode = match[1].trim();
        }
      } catch(e) {}

      setMessages(prev => [...prev, { role: 'agent', text: responseText, code: extractedCode }]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async (code: string) => {
    await Clipboard.setStringAsync(code);
  };

  return (
    <View style={[styles.container, isMobile && styles.mobileContainer]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>VIBE AI AGENT <Text style={styles.version}>[v1.5]</Text></Text>
        </View>
        <TouchableOpacity onPress={onClose}>
          <X color={theme.colors.textDim} size={20} />
        </TouchableOpacity>
      </View>

      {!isModelReady && !isDownloading && (
          <View style={styles.modelBanner}>
              <Text style={styles.bannerText}>Gemma LLM not found on device.</Text>
              <TouchableOpacity style={styles.downloadLink} onPress={handleDownload}>
                  <Download color={theme.colors.primary} size={16} />
                  <Text style={styles.downloadText}>Download AI Model (2.1GB)</Text>
              </TouchableOpacity>
          </View>
      )}

      {isDownloading && (
          <View style={styles.modelBanner}>
              <Text style={styles.bannerText}>Downloading Gemma: {(downloadProgress * 100).toFixed(1)}%</Text>
              <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${downloadProgress * 100}%` }]} />
              </View>
          </View>
      )}

      {isModelReady && (
           <View style={styles.readyBanner}>
               <CheckCircle color={theme.colors.primary} size={14} />
               <Text style={styles.readyText}>Local Engine: Gemma 2b Ready</Text>
           </View>
      )}

      <ScrollView style={styles.chatArea}>
        {messages.map((msg, index) => (
          <View key={index} style={msg.role === 'agent' ? styles.message : styles.userMessage}>
            <View style={msg.role === 'agent' ? styles.avatar : styles.userAvatar}>
              {msg.role === 'agent' ? <Sparkles color={theme.colors.primary} size={16} /> : <User color={theme.colors.text} size={16} />}
            </View>
            <View style={styles.messageContent}>
              {msg.role === 'agent' && <Text style={styles.agentTag}>[Agent]:</Text>}
              <Text style={styles.messageText}>{msg.text}</Text>
              
              {msg.code && (
                  <View style={styles.codeBlock}>
                    <View style={styles.codeHeader}>
                        <Text style={styles.codeLang}>{'<javascript>'}</Text>
                        <TouchableOpacity onPress={() => copyToClipboard(msg.code!)}>
                            <Copy color={theme.colors.textDim} size={14} />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.codeText}>{msg.code}</Text>
                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.button} onPress={() => copyToClipboard(msg.code!)}>
                            <Text style={styles.buttonText}>Copy</Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                            style={[styles.button, styles.primaryButton]} 
                            onPress={() => onInsertCode(msg.code!)}
                        >
                            <Text style={styles.primaryButtonText}>Insert</Text>
                        </TouchableOpacity>
                    </View>
                  </View>
              )}
            </View>
          </View>
        ))}
        {isGenerating && (
             <View style={styles.loadingArea}>
                 <ActivityIndicator color={theme.colors.primary} size="small" />
                 <Text style={styles.loadingText}>Gemma is thinking...</Text>
             </View>
        )}
      </ScrollView>

      <View style={styles.inputArea}>
        <TextInput 
          style={styles.input}
          placeholder="Ask AI..."
          placeholderTextColor={theme.colors.textDim}
          value={prompt}
          onChangeText={setPrompt}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend} disabled={isGenerating || isDownloading}>
          <Text style={styles.sendButtonText}>{isGenerating ? '...' : 'Send'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 350,
    backgroundColor: theme.colors.panelBackground,
    borderLeftWidth: 1,
    borderLeftColor: theme.colors.border,
    padding: theme.spacing.md,
  },
  mobileContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    zIndex: 101,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: -4, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
    paddingBottom: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  title: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
  version: {
    color: theme.colors.textDim,
    fontWeight: '400',
  },
  modelBanner: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 229, 255, 0.2)',
  },
  bannerText: {
    color: theme.colors.text,
    fontSize: 12,
    marginBottom: 8,
  },
  downloadLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  downloadText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
  },
  readyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
    opacity: 0.8,
  },
  readyText: {
    color: theme.colors.primary,
    fontSize: 11,
    fontFamily: theme.typography.code,
  },
  chatArea: {
    flex: 1,
  },
  message: {
    flexDirection: 'row',
    marginBottom: theme.spacing.lg,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.sm,
  },
  messageContent: {
    flex: 1,
  },
  messageText: {
    color: theme.colors.text,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 4,
  },
  agentTag: {
    color: theme.colors.primary,
    fontWeight: '600',
    marginBottom: 2,
  },
  codeBlock: {
    backgroundColor: '#0D1117',
    borderRadius: theme.borderRadius.md,
    padding: 10,
    marginTop: 4,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  codeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  codeLang: {
    color: theme.colors.textDim,
    fontSize: 10,
    fontFamily: theme.typography.code,
  },
  codeText: {
    color: theme.colors.codeText,
    fontFamily: theme.typography.code,
    fontSize: 11,
    lineHeight: 16,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
    gap: 6,
  },
  button: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  buttonText: {
    color: theme.colors.text,
    fontSize: 10,
  },
  primaryButton: {
    backgroundColor: 'rgba(0, 229, 255, 0.1)',
    borderColor: theme.colors.primary,
  },
  primaryButtonText: {
    color: theme.colors.primary,
    fontSize: 10,
    fontWeight: '600',
  },
  userMessage: {
    flexDirection: 'row',
    marginBottom: theme.spacing.lg,
    padding: theme.spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: theme.borderRadius.md,
  },
  userAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.sm,
  },
  loadingArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
  },
  loadingText: {
    color: theme.colors.textDim,
    fontSize: 12,
    fontStyle: 'italic',
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.sm,
    paddingBottom: 20, 
  },
  input: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    color: theme.colors.text,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 10,
  },
  sendButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: theme.borderRadius.md,
    marginLeft: theme.spacing.sm,
  },
  sendButtonText: {
    color: theme.colors.background,
    fontWeight: '700',
  }
});
