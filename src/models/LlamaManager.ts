import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system';
const { documentDirectory } = FileSystem as any;

// Only import llama.rn on native platforms
let initLlama: any;

if (Platform.OS !== 'web') {
  try {
    const llama = require('llama.rn');
    initLlama = llama.initLlama;
  } catch (e) {
    console.error('llama.rn not found or failed to load', e);
  }
}

class LlamaManager {
  private context: any = null;
  private isLoaded: boolean = false;
  private downloadProgress: number = 0;

  // Default Gemma 2b GGUF from HuggingFace (Example URL)
  private readonly MODEL_URL = 'https://huggingface.co/google/gemma-2b-it-GGUF/resolve/main/gemma-2b-it.q4_k_m.gguf';
  private readonly MODEL_NAME = 'gemma.gguf';

  async isModelDownloaded(): Promise<boolean> {
    if (Platform.OS === 'web') return false;
    const modelPath = FileSystem.documentDirectory + this.MODEL_NAME;
    const fileInfo = await FileSystem.getInfoAsync(modelPath);
    return fileInfo.exists;
  }

  async downloadModel(onProgress: (progress: number) => void): Promise<void> {
    if (Platform.OS === 'web') return;

    const modelPath = FileSystem.documentDirectory + this.MODEL_NAME;
    console.log('Starting download to:', modelPath);

    const downloadResumable = FileSystem.createDownloadResumable(
      this.MODEL_URL,
      modelPath,
      {},
      (downloadProgress) => {
        const progress = downloadProgress.totalBytesWritten / downloadProgress.totalBytesExpectedToWrite;
        this.downloadProgress = progress;
        onProgress(progress);
      }
    );

    try {
      const result = await downloadResumable.downloadAsync();
      console.log('Finished downloading to:', result?.uri);
    } catch (e) {
      console.error('Download error:', e);
      throw e;
    }
  }

  async initModel() {
    if (Platform.OS === 'web' || this.isLoaded) return;

    try {
      const modelPath = FileSystem.documentDirectory + this.MODEL_NAME;
      const isDownloaded = await this.isModelDownloaded();
      
      if (!isDownloaded) {
         console.log('Model not found. Please download it first.');
         return;
      }
      
      if (initLlama) {
        console.log('Loading model into llama.rn...');
        this.context = await initLlama({
          model: modelPath,
          use_mlock: true, 
          n_ctx: 2048,
          n_gpu_layers: 4, 
        });
        this.isLoaded = true;
        console.log('Model loaded successfully!');
      }
    } catch (e) {
      console.error('Failed to init model:', e);
    }
  }

  async generate(prompt: string, onToken?: (token: string) => void): Promise<string> {
    if (Platform.OS === 'web') {
      return "Web Preview: " + prompt;
    }

    if (!this.context || !this.isLoaded) {
      const isDownloaded = await this.isModelDownloaded();
      return isDownloaded ? "Model exists but is not initialized." : "Model is not downloaded.";
    }

    try {
      const response = await this.context.completion({
        prompt: `<start_of_turn>user\n${prompt}<end_of_turn>\n<start_of_turn>model\n`,
        n_predict: 512,
        temperature: 0.7,
        stop: ["<end_of_turn>"],
      }, (data: any) => {
        if (onToken && data.token) onToken(data.token);
      });
      return response.text;
    } catch (e) {
      console.error('Generation err:', e);
      return 'Error during generation.';
    }
  }

  async release() {
    if (this.context && Platform.OS !== 'web') {
      await this.context.release();
      this.context = null;
      this.isLoaded = false;
    }
  }
}

export const llamaManager = new LlamaManager();
