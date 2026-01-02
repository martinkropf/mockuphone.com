interface AIService {
  generateText(prompt: string): Promise<string>;
  suggestLayout(screenshot: string): Promise<any>;
  generateTemplateVariation(template: any): Promise<any>;
  remixLayout(style: string): Promise<any>;
}

class MockAIService implements AIService {
  async generateText(prompt: string): Promise<string> {
    console.log(`Generating text for prompt: ${prompt}`);
    return Promise.resolve('AI-Generated Headline');
  }

  async suggestLayout(screenshot: string): Promise<any> {
    console.log(`Suggesting layout for screenshot: ${screenshot}`);
    return Promise.resolve({
      textLayers: [
        {
          id: 'headline',
          text: 'AI Suggested Headline',
          font: 'Helvetica',
          size: 52,
          color: '#111111',
          weight: 'bold',
          alignment: 'center',
          lineHeight: 1.2,
          position: { x: 50, y: 120 },
        },
      ],
    });
  }

  async generateTemplateVariation(template: any): Promise<any> {
    console.log('Generating template variation');
    return Promise.resolve({
      id: `ai-${Date.now()}`,
      name: 'AI-Generated Template',
      thumbnailUrl: 'https://via.placeholder.com/150',
    });
  }

  async remixLayout(style: string): Promise<any> {
    console.log(`Remixing layout with style: ${style}`);
    const styles = {
      'Bold & Modern': {
        font: 'Montserrat',
        size: 64,
        color: '#000000',
        weight: 'bold',
      },
      'Elegant & Minimal': {
        font: 'Lora',
        size: 48,
        color: '#333333',
        weight: 'normal',
      },
      'Playful & Fun': {
        font: 'Comic Sans MS',
        size: 56,
        color: '#ff69b4',
        weight: 'bold',
      },
    };
    return Promise.resolve(styles[style] || styles['Bold & Modern']);
  }
}

export const aiService = new MockAIService();
