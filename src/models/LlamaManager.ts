import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system';

// Only import llama.rn on native platforms
let initLlama: any;
let LlamaContext: any;

if (Platform.OS !== 'web') {
  try {
    const llama = require('llama.rn');
    initLlama = llama.initLlama;
    LlamaContext = llama.LlamaContext;
  } catch (e) {
    console.error('llama.rn not found or failed to load', e);
  }
}

class LlamaManager {
  private context: any = null;
  private isLoaded: boolean = false;

  async initModel(modelUrl: string, modelFileName: string) {
    if (Platform.OS === 'web') {
      console.log('LLM not supported on web preview.');
      return;
    }

    try {
      console.log('Checking model...');
      const modelPath = `${FileSystem.documentDirectory}${modelFileName}`;
      
      const fileInfo = await FileSystem.getInfoAsync(modelPath);
      if (!fileInfo.exists) {
         console.log('Model file not found locally.');
         // In a real app we would download here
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
      return "Web Preview: I analyze your prompt: " + prompt + ". (Real LLM requires Android/iOS)";
    }

    if (!this.context || !this.isLoaded) {
      return "Model not loaded yet. Prompt: " + prompt;
    }

    try {
      const response = await this.context.completion({
        prompt,
        n_predict: 256,
        temperature: 0.7,
        top_k: 40,
        top_p: 0.9,
      }, (data: any) => {
        if (onToken && data.token) {
          onToken(data.token);
        }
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
