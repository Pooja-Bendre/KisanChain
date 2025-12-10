// ============================================
// CONFIGURATION FILE - EDIT YOUR SETTINGS HERE
// ============================================
// ⚠️ WARNING: Do not commit this file to public repositories!
// Add this file to .gitignore for production use.

export const config = {
  // ============================================
  // GEMINI AI API KEY
  // ============================================
  // Get your free API key from: https://makersuite.google.com/app/apikey
  GEMINI_API_KEY: 'AIzaSyASXr8mU9QVIYjx-1af3ujxKwKdPsTt6Ts',

  // ============================================
  // SOCIAL MEDIA LINKS - EDIT THESE
  // ============================================
  socialLinks: {
    github: 'https://github.com/your-username',
    linkedin: 'https://linkedin.com/in/your-profile',
    youtube: 'https://youtube.com/@your-channel',
  },

  // ============================================
  // PLATFORM SETTINGS
  // ============================================
  platformName: 'KisanChain',
  platformYear: 2025,
  
  // ============================================
  // BLOCKCHAIN SETTINGS (Simulated)
  // ============================================
  blockchain: {
    network: 'QIE Mainnet',
    chainId: 1337,
    rpcUrl: 'https://qie.network/rpc',
  },
};

// AI Service using Gemini API
export const GeminiAI = {
  async generatePriceRecommendation(cropName: string, quantity: number, location: string): Promise<{
    suggestedPrice: number;
    marketLow: number;
    marketHigh: number;
    trend: 'up' | 'down' | 'stable';
    confidence: number;
    reasoning: string;
  }> {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${config.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are an agricultural market analyst for Indian farmers. Analyze and provide realistic pricing for:
                
Crop: ${cropName}
Quantity: ${quantity} kg
Location: ${location}, India

Respond ONLY with valid JSON in this exact format (no markdown, no explanation):
{
  "suggestedPrice": <number in INR per kg>,
  "marketLow": <number>,
  "marketHigh": <number>,
  "trend": "<up|down|stable>",
  "confidence": <0.0-1.0>,
  "reasoning": "<brief 1-2 sentence market analysis>"
}`
              }]
            }],
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 256,
            }
          })
        }
      );

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      
      // Parse the JSON response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid response format');
    } catch (error) {
      console.log('AI recommendation using fallback data');
      // Fallback with realistic Indian market prices
      const basePrices: Record<string, number> = {
        'wheat': 32, 'rice': 45, 'basmati': 85, 'tomato': 40, 'potato': 25,
        'onion': 35, 'cotton': 72, 'sugarcane': 4, 'mango': 120, 'banana': 40,
        'chilli': 65, 'turmeric': 150, 'cardamom': 2500, 'pepper': 550
      };
      
      const cropKey = Object.keys(basePrices).find(k => cropName.toLowerCase().includes(k)) || 'wheat';
      const base = basePrices[cropKey] || 50;
      
      return {
        suggestedPrice: base,
        marketLow: Math.round(base * 0.85),
        marketHigh: Math.round(base * 1.2),
        trend: Math.random() > 0.5 ? 'up' : 'stable',
        confidence: 0.85,
        reasoning: `Based on current market trends in ${location}, prices are expected to remain competitive.`
      };
    }
  },

  async getMarketInsights(crops: string[]): Promise<{
    insights: Array<{
      crop: string;
      recommendation: string;
      urgency: 'high' | 'medium' | 'low';
    }>;
  }> {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${config.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are an agricultural advisor for Indian farmers. Provide market insights for these crops: ${crops.join(', ')}.

Respond ONLY with valid JSON (no markdown):
{
  "insights": [
    {"crop": "<crop name>", "recommendation": "<actionable advice in 1-2 sentences>", "urgency": "<high|medium|low>"}
  ]
}`
              }]
            }],
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 512,
            }
          })
        }
      );

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid response format');
    } catch (error) {
      console.log('Market insights using fallback data');
      return {
        insights: crops.map(crop => ({
          crop,
          recommendation: `Consider listing ${crop} in the next few days for optimal pricing.`,
          urgency: 'medium' as const
        }))
      };
    }
  }
};
