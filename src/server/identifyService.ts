import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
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
  physicalCharacteristics: string;
  habitatAndDistribution: string;
  dietAndBehaviour: string;
  alternatives: IdentificationAlternative[];
  medicalSignificanceCategory:
    | 'Medically significant'
    | 'Venomous (non-Big-Four)'
    | 'Non-venomous'
    | 'Uncertain / Treat with caution';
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

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const MAX_IMAGE_BYTES = 6 * 1024 * 1024;

export function sanitizeText(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function hasValidImageSignature(bytes: Buffer, mimeType: string): boolean {
  if (bytes.length < 12) return false;
  if (mimeType === 'image/jpeg' || mimeType === 'image/jpg') {
    return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  }
  if (mimeType === 'image/webp') {
    return (
      bytes.subarray(0, 4).toString('ascii') === 'RIFF' &&
      bytes.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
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
  physicalCharacteristics: z.string(),
  habitatAndDistribution: z.string(),
  dietAndBehaviour: z.string(),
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
2. If the image is blurry, dark, distant, obstructed, or lacks clear diagnostic scale/head/pattern features, set imageClear to false and use "Low confidence" or "Unidentifiable". Do NOT invent or guess a species when evidence is weak — state clearly that identification is inconclusive.
3. If the photograph does not appear to contain a snake (e.g. a lizard, worm, rope, landscape, person, or blank frame), set containsSnake to false, confidenceCategory to "Unidentifiable", possibleCommonName to "No snake clearly detected", scientificName to "Not applicable", and clearly explain that no snake could be identified.
4. Never fabricate scientific names, rescuer phone numbers, hospital details, or antivenom dosages.
5. NEVER instruct the user to catch, touch, handle, restrain, trap, move, or kill a snake. Always instruct observing from a safe distance and contacting a trained wildlife rescuer if the snake is in a human living space.
6. Never claim a snake is safe to touch. Even for non-venomous species, emphasize keeping distance and avoiding disturbance.
7. If the snake resembles a medically significant Indian species (e.g., Spectacled Cobra, Monocled Cobra, Common Krait, Banded Krait, Russell's Viper, Saw-scaled Viper, King Cobra, Pit Vipers, Sea Snakes) or if identification is uncertain, mark medicalSignificanceCategory appropriately ("Medically significant" or "Uncertain / Treat with caution") and advise keeping a safe distance and contacting a trained rescuer.
8. Focus on Indian snake species and visible morphological cues (body proportions, dorsal pattern, head shape, hood marks, scale/eye traits only if clearly visible). When providing a tentative species match, keep scientificName strictly as the clean Latin binomial (e.g., "Naja naja") without parenthetical qualifiers, or "Not applicable" when no snake is detected.
9. Always populate physicalCharacteristics, habitatAndDistribution, and dietAndBehaviour concisely for any tentatively matched species; if identification is inconclusive or no snake is detected, state "Inconclusive from this photograph — cannot determine species-specific traits reliably."
10. Return strictly valid JSON matching the schema with plain text (no HTML, no markdown).`;

function extractErrorStatus(error: unknown): number | undefined {
  if (!error || typeof error !== 'object') return undefined;
  const e = error as { statusCode?: number; status?: number; code?: number };
  if (typeof e.statusCode === 'number') return e.statusCode;
  if (typeof e.status === 'number') return e.status;
  if (typeof e.code === 'number') return e.code;
  return undefined;
}

function sleepWithSignal(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      const abortErr = new Error('Aborted');
      abortErr.name = 'AbortError';
      reject(abortErr);
      return;
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      const abortErr = new Error('Aborted');
      abortErr.name = 'AbortError';
      reject(abortErr);
    };
    signal.addEventListener('abort', onAbort, { once: true });
  });
}

export class GeminiPreliminaryClassifier implements SnakeClassifierProvider {
  public readonly id = 'gemini-4-hydrogen-preliminary';

  public async classify(input: IdentifyInput): Promise<PreliminaryIdentificationResult> {
    const isHi = input.language === 'hi';
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      const err = new Error(
        isHi
          ? 'सर्वर पर GEMINI_API_KEY कॉन्फ़िगर नहीं है।'
          : 'GEMINI_API_KEY is not configured on the server.'
      );
      (err as Error & { statusCode?: number }).statusCode = 503;
      throw err;
    }

    const normalizedMime = input.mimeType === 'image/jpg' ? 'image/jpeg' : input.mimeType;
    if (!ALLOWED_MIME_TYPES.has(input.mimeType.toLowerCase())) {
      const err = new Error(
        isHi
          ? 'असमर्थित इमेज प्रारूप। कृपया JPEG, PNG या WebP फ़ोटो अपलोड करें।'
          : 'Unsupported image format. Please upload a JPEG, PNG, or WebP photograph.'
      );
      (err as Error & { statusCode?: number }).statusCode = 400;
      throw err;
    }

    const cleanedBase64 = input.imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '').trim();
    if (!cleanedBase64) {
      const err = new Error(
        isHi ? 'खाली इमेज डेटा भेजा गया है।' : 'Empty image payload provided.'
      );
      (err as Error & { statusCode?: number }).statusCode = 400;
      throw err;
    }

    const decodedBytes = Buffer.from(cleanedBase64, 'base64');
    if (decodedBytes.length === 0) {
      const err = new Error(
        isHi
          ? 'अमान्य इमेज एन्कोडिंग। कृपया फ़ोटो फिर से चुनें और प्रयास करें।'
          : 'Invalid image encoding. Please re-select the photograph and try again.'
      );
      (err as Error & { statusCode?: number }).statusCode = 400;
      throw err;
    }
    if (decodedBytes.length > MAX_IMAGE_BYTES) {
      const err = new Error(
        isHi
          ? 'फ़ोटो 6 MB अपलोड सीमा से अधिक है। कृपया छोटी या कम्प्रेस की गई फ़ोटो चुनें।'
          : 'Image exceeds the 6 MB upload limit. Please compress or choose a smaller photograph.'
      );
      (err as Error & { statusCode?: number }).statusCode = 413;
      throw err;
    }
    if (!hasValidImageSignature(decodedBytes, normalizedMime)) {
      const err = new Error(
        isHi
          ? 'अमान्य या क्षतिग्रस्त इमेज फ़ाइल। कृपया मान्य JPEG, PNG या WebP फ़ोटो चुनें।'
          : 'Invalid or corrupted image file. Please select a valid JPEG, PNG, or WebP photo.'
      );
      (err as Error & { statusCode?: number }).statusCode = 400;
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
    const timeoutId = setTimeout(() => controller.abort(), 50000);

    try {
      const langNote = isHi
        ? 'Provide possibleCommonName, safetyGuidance, uncertaintyExplanation, visualFeatures, physicalCharacteristics, habitatAndDistribution, dietAndBehaviour, and alternatives (both commonName and reason) in natural, simple Indian Hindi (Devanagari script). Keep scientificName, family, genus, and alternatives.scientificName strictly in Latin scientific form (or "Not applicable" if no snake is detected). Keep confidenceCategory and medicalSignificanceCategory as the exact schema enum values.'
        : 'Provide all descriptive fields in clear, accessible English while keeping scientific names in Latin binomial form.';

      const buildParams = (model: string, signal: AbortSignal) => ({
        model,
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: normalizedMime,
                data: cleanedBase64,
              },
            },
            {
              text: `Analyze this photograph for a preliminary Indian snake identification. ${langNote} Remember: never guess when unclear, never give handling instructions, and always prioritize human and wildlife safety.`,
            },
          ],
        },
        config: {
          abortSignal: signal,
          ...(model === 'gemini-4-hydrogen'
            ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
            : {}),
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
              physicalCharacteristics: { type: Type.STRING },
              habitatAndDistribution: { type: Type.STRING },
              dietAndBehaviour: { type: Type.STRING },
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

      const candidateAttempts: Array<{ model: string; delayBeforeMs: number; attemptTimeoutMs: number }> = [
        { model: 'gemini-4-hydrogen', delayBeforeMs: 0, attemptTimeoutMs: 8000 },
        { model: 'gemini-3.1-flash-lite', delayBeforeMs: 250, attemptTimeoutMs: 22000 },
        { model: 'gemini-3.1-flash-lite', delayBeforeMs: 600, attemptTimeoutMs: 18000 },
      ];

      let response;
      let usedModel = 'gemini-4-hydrogen';
      for (let i = 0; i < candidateAttempts.length; i++) {
        const { model, delayBeforeMs, attemptTimeoutMs } = candidateAttempts[i];
        if (delayBeforeMs > 0) {
          await sleepWithSignal(delayBeforeMs, controller.signal);
        }
        const attemptController = new AbortController();
        const attemptTimer = setTimeout(() => attemptController.abort(), attemptTimeoutMs);
        const onOuterAbort = () => attemptController.abort();
        controller.signal.addEventListener('abort', onOuterAbort, { once: true });

        try {
          usedModel = model;
          response = await ai.models.generateContent(buildParams(model, attemptController.signal));
          break;
        } catch (err) {
          if (controller.signal.aborted) throw err;
          const isAttemptTimeout = err instanceof Error && err.name === 'AbortError';
          const status = extractErrorStatus(err);
          console.error(
            `[identifyService attempt ${i + 1} (${model}) error]`,
            isAttemptTimeout ? 'ATTEMPT_TIMEOUT' : status,
            err instanceof Error ? err.message : String(err)
          );
          const isTransient = isAttemptTimeout || status === 503 || status === 502 || status === 500 || status === 429;
          if (!isTransient || i === candidateAttempts.length - 1) {
            throw err;
          }
        } finally {
          clearTimeout(attemptTimer);
          controller.signal.removeEventListener('abort', onOuterAbort);
        }
      }

      const rawText = (response?.text ?? '').trim();
      if (!rawText) {
        const err = new Error(
          isHi
            ? 'AI सेवा से खाली उत्तर प्राप्त हुआ। कृपया पुनः प्रयास करें।'
            : 'The AI service returned an empty response. Please try again.'
        );
        (err as Error & { statusCode?: number }).statusCode = 502;
        throw err;
      }

      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(rawText);
      } catch {
        const err = new Error(
          isHi
            ? 'पहचान परिणाम सही प्रारूप में प्राप्त नहीं हुआ। कृपया दूसरी फ़ोटो आज़माएँ।'
            : 'Received malformed identification output. Please try another photograph.'
        );
        (err as Error & { statusCode?: number }).statusCode = 502;
        throw err;
      }

      const validated = RawIdentificationSchema.safeParse(parsedJson);
      if (!validated.success) {
        const err = new Error(
          isHi
            ? 'AI परिणाम सुरक्षा जाँच में मान्य नहीं हो सका। कृपया दूसरी फ़ोटो आज़माएँ।'
            : 'AI output failed safety schema validation. Please try another photograph.'
        );
        (err as Error & { statusCode?: number }).statusCode = 502;
        throw err;
      }

      const d = validated.data;
      const isInconclusive =
        !d.containsSnake ||
        !d.imageClear ||
        d.confidenceCategory === 'Unidentifiable' ||
        d.confidenceCategory === 'Low confidence';

      const isUncertainOrMedSig =
        isInconclusive ||
        d.medicalSignificanceCategory === 'Medically significant' ||
        d.medicalSignificanceCategory === 'Venomous (non-Big-Four)' ||
        d.medicalSignificanceCategory === 'Uncertain / Treat with caution';

      const enforcedSafety =
        d.medicalSignificanceCategory === 'Medically significant' ||
        d.medicalSignificanceCategory === 'Venomous (non-Big-Four)'
          ? isHi
            ? 'इस साँप को संभावित रूप से खतरनाक मानें। सुरक्षित दूरी बनाए रखें और प्रशिक्षित वन्यजीव रेस्क्यूअर से संपर्क करें।'
            : 'Treat the snake as potentially dangerous. Keep your distance and contact a trained rescuer.'
          : sanitizeText(d.safetyGuidance, 350) ||
            (isHi
              ? 'सुरक्षित दूरी से देखें। साँप के पास न जाएँ, न छुएँ, न घेरें और न ही पकड़ने की कोशिश करें।'
              : 'Observe from a safe distance. Never approach, touch, corner, or attempt to capture the snake.');

      const inconclusiveText = isHi
        ? 'इस फ़ोटो से अनिर्णीत — प्रजाति-स्तर की स्पष्ट विशेषताएँ सुनिश्चित नहीं हो सकीं।'
        : 'Inconclusive from this photograph — clear species-level traits could not be confirmed.';

      const unverifiedLabel = isHi ? 'असत्यापित' : 'Unverified';
      const notApplicableLabel = 'Not applicable';

      return {
        statusLabel: isHi
          ? 'AI-सहायता प्राप्त प्रारंभिक पहचान — यह विशेषज्ञ-पुष्ट पहचान नहीं है।'
          : 'AI-assisted preliminary identification — not an expert-confirmed identification.',
        modelProvider: `${usedModel}-preliminary`,
        imageClear: d.imageClear,
        containsSnake: d.containsSnake,
        expertVerificationNeeded: true,
        possibleCommonName: d.containsSnake
          ? sanitizeText(d.possibleCommonName, 120) ||
            (isHi ? 'अनिश्चित साँप प्रजाति' : 'Uncertain snake species')
          : isHi
            ? 'साँप स्पष्ट रूप से नहीं दिखा'
            : 'No snake clearly detected',
        scientificName: d.containsSnake
          ? sanitizeText(d.scientificName, 120) || unverifiedLabel
          : notApplicableLabel,
        family: d.containsSnake
          ? sanitizeText(d.family, 80) || unverifiedLabel
          : notApplicableLabel,
        genus: d.containsSnake
          ? sanitizeText(d.genus, 80) || unverifiedLabel
          : notApplicableLabel,
        confidenceCategory: !d.containsSnake ? 'Unidentifiable' : d.confidenceCategory,
        visualFeatures: d.visualFeatures.map((item) => sanitizeText(item, 180)).filter(Boolean),
        physicalCharacteristics:
          !d.containsSnake || d.confidenceCategory === 'Unidentifiable'
            ? inconclusiveText
            : sanitizeText(d.physicalCharacteristics, 450) || inconclusiveText,
        habitatAndDistribution:
          !d.containsSnake || d.confidenceCategory === 'Unidentifiable'
            ? inconclusiveText
            : sanitizeText(d.habitatAndDistribution, 450) || inconclusiveText,
        dietAndBehaviour:
          !d.containsSnake || d.confidenceCategory === 'Unidentifiable'
            ? inconclusiveText
            : sanitizeText(d.dietAndBehaviour, 450) || inconclusiveText,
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
          sanitizeText(d.uncertaintyExplanation, 450) ||
          (isHi
            ? 'केवल एक फ़ोटो के आधार पर दृश्य पहचान से प्रजाति की शत-प्रतिशत पुष्टि नहीं की जा सकती।'
            : 'Visual identification from a single photograph cannot confirm species identity with certainty.'),
        isMedicallySignificantWarning: isUncertainOrMedSig,
      };
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        const err = new Error(
          isHi
            ? 'पहचान अनुरोध का समय समाप्त हो गया। कृपया अपना नेटवर्क जाँचें और फिर प्रयास करें।'
            : 'Identification request timed out. Please check your connection and try again.'
        );
        (err as Error & { statusCode?: number }).statusCode = 504;
        throw err;
      }
      const status = extractErrorStatus(error);
      console.error(
        '[identifyService final error]',
        status,
        error instanceof Error ? error.message : String(error)
      );
      if (status === 400 || status === 403) {
        const err = new Error(
          isHi
            ? 'AI पहचान सेवा ने अनुरोध या API क्रेडेंशियल अस्वीकार कर दिए। कृपया Settings > Secrets में GEMINI_API_KEY जाँचें।'
            : 'The AI identification service rejected the API credentials or request. Please verify GEMINI_API_KEY in Settings > Secrets.'
        );
        (err as Error & { statusCode?: number }).statusCode = status;
        throw err;
      }
      if (status === 429) {
        const err = new Error(
          isHi
            ? 'AI पहचान की अनुरोध सीमा (quota) पूरी हो गई है। कृपया थोड़ी देर प्रतीक्षा करें या Gemini API कोटा जाँचें।'
            : 'AI identification quota or rate limit was reached. Please wait briefly or check your Gemini API quota in Settings > Secrets.'
        );
        (err as Error & { statusCode?: number }).statusCode = 429;
        throw err;
      }
      if (status === 503 || status === 502 || status === 500) {
        const err = new Error(
          isHi
            ? 'AI पहचान सेवा अस्थायी रूप से व्यस्त है। कृपया थोड़ी देर बाद फिर प्रयास करें या सत्यापित रेस्क्यूअर से संपर्क करें।'
            : 'The AI identification service is temporarily overloaded. Please wait a moment and try again, or contact a verified rescuer.'
        );
        (err as Error & { statusCode?: number }).statusCode = 503;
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
