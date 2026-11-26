import { GoogleGenAI, Type } from '@google/genai';
import { z } from 'zod';

export type ConfidenceCategory =
  | 'Higher confidence'
  | 'Moderate confidence'
  | 'Low confidence'
  | 'Unidentifiable';

export interface IdentificationAlternative {
  commonName: string;
  scientificName: string;
  reason: string;
}

export interface PreliminaryIdentificationResult {
  statusLabel: string;
  modelProvider: string;
  imageClear: boolean;
  containsSnake: boolean;
  expertVerificationNeeded: boolean;
  possibleCommonName: string;
  scientificName: string;
  family: string;
  genus: string;
  confidenceCategory: ConfidenceCategory;
  visualFeatures: string[];
  alternatives: IdentificationAlternative[];
  medicalSignificanceCategory: 'Medically significant' | 'Venomous (non-Big-Four)' | 'Non-venomous' | 'Uncertain / Treat with caution';
  safetyGuidance: string;
  uncertaintyExplanation: string;
  isMedicallySignificantWarning: boolean;
}

export interface IdentifyInput {
  imageBase64: string;
  mimeType: string;
  language?: 'en' | 'hi';
}

export interface SnakeClassifierProvider {
  readonly id: string;
  classify(input: IdentifyInput): Promise<PreliminaryIdentificationResult>;
}

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_IMAGE_BYTES = 6 * 1024 * 1024;

export function sanitizeText(value: unknown, maxLen = 400): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

const RawAlternativeSchema = z.object({
  commonName: z.string(),
  scientificName: z.string(),
  reason: z.string(),
});

const RawIdentificationSchema = z.object({
  imageClear: z.boolean(),
  containsSnake: z.boolean(),
  expertVerificationNeeded: z.boolean(),
  possibleCommonName: z.string(),
  scientificName: z.string(),
  family: z.string(),
  genus: z.string(),
  confidenceCategory: z.enum([
    'Higher confidence',
    'Moderate confidence',
    'Low confidence',
    'Unidentifiable',
  ]),
  visualFeatures: z.array(z.string()).max(8),
  alternatives: z.array(RawAlternativeSchema).max(5),
  medicalSignificanceCategory: z.enum([
    'Medically significant',
    'Venomous (non-Big-Four)',
    'Non-venomous',
    'Uncertain / Treat with caution',
  ]),
  safetyGuidance: z.string(),
  uncertaintyExplanation: z.string(),
});

const SYSTEM_INSTRUCTION = `You are a careful herpetological visual-triage assistant for SarpaSaathi, an Indian snake conservation and public safety platform.
Follow these strict safety and scientific accuracy rules:
1. All identifications are PRELIMINARY ONLY. Never claim absolute certainty.
2. If the image is blurry, dark, distant, obstructed, or lacks clear diagnostic scale/head/pattern features, set imageClear to false and use "Low confidence" or "Unidentifiable". Do NOT guess a species when evidence is weak.
3. If the photograph does not appear to contain a snake (e.g. a lizard, worm, rope, landscape, person, or blank frame), set containsSnake to false, confidenceCategory to "Unidentifiable", possibleCommonName to "No snake clearly detected", and scientificName to "Not applicable".
4. Never fabricate scientific names, rescuer phone numbers, hospital details, or antivenom dosages.
5. NEVER instruct the user to catch, touch, handle, restrain, trap, move, or kill a snake. Always instruct observing from a safe distance and contacting a trained wildlife rescuer if the snake is in a human living space.
6. Never claim a snake is safe to touch. Even for non-venomous species, emphasize keeping distance and avoiding disturbance.
7. If the snake resembles a medically significant Indian species (e.g., Spectacled Cobra, Monocled Cobra, Common Krait, Banded Krait, Russell's Viper, Saw-scaled Viper, King Cobra, Pit Vipers, Sea Snakes) or if identification is uncertain, mark medicalSignificanceCategory appropriately ("Medically significant" or "Uncertain / Treat with caution") and advise keeping a safe distance and contacting a trained rescuer.
8. Focus on Indian snake species and visible morphological cues (body proportions, dorsal pattern, head shape, hood marks, eye pupil/scales only if clearly visible).
9. Return strictly valid JSON matching the schema with plain text (no HTML, no markdown).`;

export class GeminiPreliminaryClassifier implements SnakeClassifierProvider {
  public readonly id = 'gemini-4-hydrogen-preliminary';

  public async classify(input: IdentifyInput): Promise<PreliminaryIdentificationResult> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      const err = new Error('GEMINI_API_KEY is not configured on the server.');
      (err as Error & { statusCode?: number }).statusCode = 503;
      throw err;
    }

    if (!ALLOWED_MIME_TYPES.has(input.mimeType)) {
      const err = new Error('Unsupported image format. Please upload a JPEG, PNG, or WebP photograph.');
      (err as Error & { statusCode?: number }).statusCode = 400;
      throw err;
    }

    const cleanedBase64 = input.imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '').trim();
    if (!cleanedBase64) {
      const err = new Error('Empty image payload provided.');
      (err as Error & { statusCode?: number }).statusCode = 400;
      throw err;
    }

    const estimatedBytes = Math.ceil((cleanedBase64.length * 3) / 4);
    if (estimatedBytes > MAX_IMAGE_BYTES) {
      const err = new Error('Image exceeds the 6 MB upload limit. Please compress or choose a smaller photograph.');
      (err as Error & { statusCode?: number }).statusCode = 413;
      throw err;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 28000);

    try {
      const langNote =
        input.language === 'hi'
          ? 'Provide safetyGuidance, uncertaintyExplanation, visualFeatures, and alternative reasons in clear, simple Hindi while keeping scientific names in Latin binomial form.'
          : 'Provide all descriptive fields in clear, accessible English while keeping scientific names in Latin binomial form.';

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: input.mimeType,
                data: cleanedBase64,
              },
            },
            {
              text: `Analyze this photograph for a preliminary Indian snake identification. ${langNote} Remember: never guess when unclear, never give handling instructions, and always prioritize human and wildlife safety.`,
            },
          ],
        },
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              imageClear: { type: Type.BOOLEAN },
              containsSnake: { type: Type.BOOLEAN },
              expertVerificationNeeded: { type: Type.BOOLEAN },
              possibleCommonName: { type: Type.STRING },
              scientificName: { type: Type.STRING },
              family: { type: Type.STRING },
              genus: { type: Type.STRING },
              confidenceCategory: {
                type: Type.STRING,
                enum: ['Higher confidence', 'Moderate confidence', 'Low confidence', 'Unidentifiable'],
              },
              visualFeatures: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              alternatives: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    commonName: { type: Type.STRING },
                    scientificName: { type: Type.STRING },
                    reason: { type: Type.STRING },
                  },
                },
              },
              medicalSignificanceCategory: {
                type: Type.STRING,
                enum: [
                  'Medically significant',
                  'Venomous (non-Big-Four)',
                  'Non-venomous',
                  'Uncertain / Treat with caution',
                ],
              },
              safetyGuidance: { type: Type.STRING },
              uncertaintyExplanation: { type: Type.STRING },
            },
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        const err = new Error('The AI service returned an empty response. Please try again.');
        (err as Error & { statusCode?: number }).statusCode = 502;
        throw err;
      }

      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(rawText);
      } catch {
        const err = new Error('Received malformed identification output. Please try another photograph.');
        (err as Error & { statusCode?: number }).statusCode = 502;
        throw err;
      }

      const validated = RawIdentificationSchema.safeParse(parsedJson);
      if (!validated.success) {
        const err = new Error('AI output failed safety schema validation. Please try another photograph.');
        (err as Error & { statusCode?: number }).statusCode = 502;
        throw err;
      }

      const d = validated.data;
      const isUncertainOrMedSig =
        !d.containsSnake ||
        !d.imageClear ||
        d.confidenceCategory === 'Low confidence' ||
        d.confidenceCategory === 'Unidentifiable' ||
        d.medicalSignificanceCategory === 'Medically significant' ||
        d.medicalSignificanceCategory === 'Venomous (non-Big-Four)' ||
        d.medicalSignificanceCategory === 'Uncertain / Treat with caution';

      const enforcedSafety =
        d.medicalSignificanceCategory === 'Medically significant' ||
        d.medicalSignificanceCategory === 'Venomous (non-Big-Four)'
          ? 'Treat the snake as potentially dangerous. Keep your distance and contact a trained rescuer.'
          : sanitizeText(d.safetyGuidance, 350) ||
            'Observe from a safe distance. Never approach, touch, corner, or attempt to capture the snake.';

      return {
        statusLabel: 'AI-assisted preliminary identification — not an expert-confirmed identification.',
        modelProvider: this.id,
        imageClear: d.imageClear,
        containsSnake: d.containsSnake,
        expertVerificationNeeded: true,
        possibleCommonName: d.containsSnake
          ? sanitizeText(d.possibleCommonName, 120) || 'Uncertain snake species'
          : 'No snake clearly detected',
        scientificName: d.containsSnake
          ? sanitizeText(d.scientificName, 120) || 'Unverified'
          : 'Not applicable',
        family: sanitizeText(d.family, 80) || 'Unverified',
        genus: sanitizeText(d.genus, 80) || 'Unverified',
        confidenceCategory: !d.containsSnake ? 'Unidentifiable' : d.confidenceCategory,
        visualFeatures: d.visualFeatures.map((item) => sanitizeText(item, 180)).filter(Boolean),
        alternatives: d.alternatives
          .map((alt) => ({
            commonName: sanitizeText(alt.commonName, 100),
            scientificName: sanitizeText(alt.scientificName, 100),
            reason: sanitizeText(alt.reason, 220),
          }))
          .filter((alt) => alt.commonName.length > 0),
        medicalSignificanceCategory: d.containsSnake
          ? d.medicalSignificanceCategory
          : 'Uncertain / Treat with caution',
        safetyGuidance: enforcedSafety,
        uncertaintyExplanation:
          sanitizeText(d.uncertaintyExplanation, 400) ||
          'Visual identification from a single photograph cannot confirm species identity with certainty.',
        isMedicallySignificantWarning: isUncertainOrMedSig,
      };
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        const err = new Error('Identification request timed out. Please check your connection and try again.');
        (err as Error & { statusCode?: number }).statusCode = 504;
        throw err;
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  }
}

const activeClassifier: SnakeClassifierProvider = new GeminiPreliminaryClassifier();

export async function identifySnakeImage(input: IdentifyInput): Promise<PreliminaryIdentificationResult> {
  return activeClassifier.classify(input);
}
