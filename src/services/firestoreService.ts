import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import type {
  FeedbackRecord,
  HospitalRecord,
  IdentificationHistoryItem,
  IdentificationResultData,
  LanguageCode,
  RescueCaseRecord,
  RescueRequestRecord,
  RescuerApplicationRecord,
  RescuerRecord,
  SightingRecord,
  SpeciesProfile,
  UserProfileData,
} from '../types/domain';

export const BOOTSTRAP_ADMIN_EMAIL = 'wildlifematters05@gmail.com';

export async function signInWithGoogle(): Promise<User> {
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export async function checkIsAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email === BOOTSTRAP_ADMIN_EMAIL) return true;
  try {
    const snap = await getDoc(doc(db, 'adminUsers', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function ensureUserProfile(user: User, preferredLanguage: LanguageCode): Promise<UserProfileData> {
  const path = `users/${user.uid}`;
  try {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid: user.uid,
        displayName: String(data.displayName || user.displayName || 'Citizen Naturalist'),
        email: String(data.email || user.email || ''),
        preferredLanguage: data.preferredLanguage === 'hi' ? 'hi' : 'en',
        savedSpeciesIds: Array.isArray(data.savedSpeciesIds) ? data.savedSpeciesIds : [],
        completedLessonIds: Array.isArray(data.completedLessonIds) ? data.completedLessonIds : [],
        quizScores: typeof data.quizScores === 'object' && data.quizScores ? data.quizScores : {},
        certificateIssuedAt: typeof data.certificateIssuedAt === 'string' ? data.certificateIssuedAt : undefined,
        shareLocationConsent: Boolean(data.shareLocationConsent),
        accountDeletionRequested: Boolean(data.accountDeletionRequested),
        suspended: Boolean(data.suspended),
      };
    }

    const payload = {
      uid: user.uid,
      displayName: (user.displayName || 'Citizen Naturalist').slice(0, 120),
      email: (user.email || '').slice(0, 200),
      preferredLanguage,
      savedSpeciesIds: [] as string[],
      completedLessonIds: [] as string[],
      quizScores: {},
      shareLocationConsent: false,
      accountDeletionRequested: false,
      suspended: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
    return {
      uid: user.uid,
      displayName: payload.displayName,
      email: payload.email,
      preferredLanguage,
      savedSpeciesIds: [],
      completedLessonIds: [],
      quizScores: {},
      shareLocationConsent: false,
      accountDeletionRequested: false,
      suspended: false,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserProfileFields(
  uid: string,
  updates: Partial<
    Pick<
      UserProfileData,
      | 'displayName'
      | 'preferredLanguage'
      | 'savedSpeciesIds'
      | 'completedLessonIds'
      | 'quizScores'
      | 'certificateIssuedAt'
      | 'shareLocationConsent'
      | 'accountDeletionRequested'
    >
  >
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveIdentificationToHistory(
  uid: string,
  result: IdentificationResultData
): Promise<void> {
  const path = 'identificationHistory';
  try {
    await addDoc(collection(db, path), {
      userId: uid,
      possibleCommonName: result.possibleCommonName.slice(0, 140),
      scientificName: result.scientificName.slice(0, 140),
      confidenceCategory: result.confidenceCategory,
      medicalSignificance: result.medicalSignificanceCategory.slice(0, 140),
      notes: result.uncertaintyExplanation.slice(0, 400),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchIdentificationHistory(uid: string): Promise<IdentificationHistoryItem[]> {
  const path = 'identificationHistory';
  try {
    const q = query(collection(db, path), where('userId', '==', uid));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const ts = data.createdAt?.toDate ? data.createdAt.toDate().toLocaleString() : 'Recent';
      return {
        id: d.id,
        userId: String(data.userId),
        possibleCommonName: String(data.possibleCommonName || ''),
        scientificName: String(data.scientificName || ''),
        confidenceCategory: data.confidenceCategory,
        medicalSignificance: String(data.medicalSignificance || ''),
        notes: String(data.notes || ''),
        createdAtLabel: ts,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchVerifiedRescuers(): Promise<RescuerRecord[]> {
  const path = 'rescuers';
  try {
    const q = query(collection(db, path), where('verificationStatus', '==', 'verified'));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          userId: String(data.userId || ''),
          name: String(data.name || ''),
          phone: String(data.phone || ''),
          city: String(data.city || ''),
          district: String(data.district || data.city || ''),
          state: String(data.state || ''),
          pinCode: data.pinCode ? String(data.pinCode) : undefined,
          serviceArea: String(data.serviceArea || ''),
          lat: typeof data.lat === 'number' ? data.lat : 20.5937,
          lng: typeof data.lng === 'number' ? data.lng : 78.9629,
          organisation: String(data.organisation || 'Independent Verified Rescuer'),
          experienceYears: typeof data.experienceYears === 'number' ? data.experienceYears : 1,
          qualifications: 'Verified by SarpaSaathi Administrator',
          languages: Array.isArray(data.languages) ? data.languages : ['Hindi', 'English'],
          availability: data.availability || 'available',
          verificationStatus: data.verificationStatus,
          lastVerifiedDate: String(data.lastVerifiedDate || 'Verified'),
          isDemo: Boolean(data.isDemo),
        } as RescuerRecord;
      })
      .filter((r) => !r.isDemo);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchVerifiedHospitals(): Promise<HospitalRecord[]> {
  const path = 'hospitals';
  try {
    const q = query(collection(db, path), where('verificationStatus', '==', 'verified'));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          name: String(data.name || ''),
          city: String(data.city || ''),
          district: String(data.district || data.city || ''),
          state: String(data.state || ''),
          phone: String(data.phone || ''),
          lat: typeof data.lat === 'number' ? data.lat : 20.5937,
          lng: typeof data.lng === 'number' ? data.lng : 78.9629,
          capabilitiesNote: 'Admin-verified medical facility listing. Confirm antivenom availability upon arrival/call.',
          source: String(data.source || 'Verified Health Registry'),
          verificationStatus: data.verificationStatus,
          lastVerifiedDate: String(data.lastVerifiedDate || 'Verified'),
          isDemo: Boolean(data.isDemo),
        } as HospitalRecord;
      })
      .filter((h) => !h.isDemo);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function submitRescuerApplication(
  uid: string,
  form: Omit<RescuerApplicationRecord, 'id' | 'userId' | 'status' | 'createdAtLabel'>
): Promise<void> {
  const path = 'rescuerApplications';
  try {
    await addDoc(collection(db, path), {
      userId: uid,
      name: form.name.trim().slice(0, 120),
      phone: form.phone.trim().slice(0, 32),
      city: form.city.trim().slice(0, 100),
      state: form.state.trim().slice(0, 100),
      serviceArea: form.serviceArea.trim().slice(0, 200),
      experience: form.experience.trim().slice(0, 1000),
      training: form.training.trim().slice(0, 600),
      organisation: form.organisation.trim().slice(0, 160),
      documentReference: form.documentReference.trim().slice(0, 300),
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchMyRescuerApplications(uid: string): Promise<RescuerApplicationRecord[]> {
  const path = 'rescuerApplications';
  try {
    const q = query(collection(db, path), where('userId', '==', uid));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        userId: String(data.userId),
        name: String(data.name || ''),
        phone: String(data.phone || ''),
        city: String(data.city || ''),
        state: String(data.state || ''),
        serviceArea: String(data.serviceArea || ''),
        experience: String(data.experience || ''),
        training: String(data.training || ''),
        organisation: String(data.organisation || ''),
        documentReference: String(data.documentReference || ''),
        status: data.status || 'pending',
        adminNote: data.adminNote ? String(data.adminNote) : undefined,
        createdAtLabel: data.createdAt?.toDate ? data.createdAt.toDate().toLocaleDateString() : 'Submitted',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function submitCitizenSighting(
  uid: string,
  form: {
    possibleSpecies: string;
    observedAt: string;
    approximateArea: string;
    state: string;
    habitatType: string;
    observation: string;
    notes: string;
    shareLocationWithAdmins: boolean;
    exactLocationNote?: string;
    lat?: number;
    lng?: number;
  }
): Promise<void> {
  const path = 'sightings';
  try {
    const docRef = await addDoc(collection(db, path), {
      userId: uid,
      possibleSpecies: form.possibleSpecies.trim().slice(0, 120),
      observedAt: form.observedAt.trim().slice(0, 64),
      approximateArea: form.approximateArea.trim().slice(0, 160),
      state: form.state.trim().slice(0, 100),
      habitatType: form.habitatType.trim().slice(0, 100),
      observation: form.observation.trim().slice(0, 800),
      notes: form.notes.trim().slice(0, 600),
      shareLocationWithAdmins: Boolean(form.shareLocationWithAdmins),
      moderationStatus: 'pending',
      deletionRequested: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    if (form.shareLocationWithAdmins && form.exactLocationNote) {
      await setDoc(doc(db, 'sightings', docRef.id, 'private', 'coordinates'), {
        userId: uid,
        exactLocationNote: form.exactLocationNote.trim().slice(0, 300),
        ...(typeof form.lat === 'number' ? { lat: form.lat } : {}),
        ...(typeof form.lng === 'number' ? { lng: form.lng } : {}),
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchApprovedSightings(): Promise<SightingRecord[]> {
  const path = 'sightings';
  try {
    const q = query(collection(db, path), where('moderationStatus', '==', 'approved'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        userId: String(data.userId),
        possibleSpecies: String(data.possibleSpecies || ''),
        observedAt: String(data.observedAt || ''),
        approximateArea: String(data.approximateArea || ''),
        state: String(data.state || ''),
        habitatType: String(data.habitatType || ''),
        observation: String(data.observation || ''),
        notes: String(data.notes || ''),
        shareLocationWithAdmins: Boolean(data.shareLocationWithAdmins),
        moderationStatus: data.moderationStatus,
        deletionRequested: Boolean(data.deletionRequested),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchMySightings(uid: string): Promise<SightingRecord[]> {
  const path = 'sightings';
  try {
    const q = query(collection(db, path), where('userId', '==', uid));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        userId: String(data.userId),
        possibleSpecies: String(data.possibleSpecies || ''),
        observedAt: String(data.observedAt || ''),
        approximateArea: String(data.approximateArea || ''),
        state: String(data.state || ''),
        habitatType: String(data.habitatType || ''),
        observation: String(data.observation || ''),
        notes: String(data.notes || ''),
        shareLocationWithAdmins: Boolean(data.shareLocationWithAdmins),
        moderationStatus: data.moderationStatus,
        deletionRequested: Boolean(data.deletionRequested),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function requestSightingDeletion(sightingId: string): Promise<void> {
  const path = `sightings/${sightingId}`;
  try {
    await updateDoc(doc(db, 'sightings', sightingId), {
      deletionRequested: true,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function submitFeedback(
  uid: string,
  payload: {
    type: FeedbackRecord['type'];
    targetId: string;
    helpful?: boolean;
    comment: string;
  }
): Promise<void> {
  const path = 'feedback';
  try {
    await addDoc(collection(db, path), {
      userId: uid,
      type: payload.type,
      targetId: payload.targetId.slice(0, 128),
      ...(typeof payload.helpful === 'boolean' ? { helpful: payload.helpful } : {}),
      comment: payload.comment.trim().slice(0, 800),
      status: 'open',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// Professional Rescuer Portal methods
export async function fetchRescuerOwnRecord(uid: string): Promise<RescuerRecord | null> {
  const path = `rescuers/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'rescuers', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      id: snap.id,
      userId: String(data.userId),
      name: String(data.name || ''),
      phone: String(data.phone || ''),
      city: String(data.city || ''),
      district: String(data.district || ''),
      state: String(data.state || ''),
      serviceArea: String(data.serviceArea || ''),
      lat: typeof data.lat === 'number' ? data.lat : 20.5937,
      lng: typeof data.lng === 'number' ? data.lng : 78.9629,
      organisation: String(data.organisation || ''),
      experienceYears: typeof data.experienceYears === 'number' ? data.experienceYears : 1,
      qualifications: 'Verified Rescuer',
      languages: Array.isArray(data.languages) ? data.languages : ['Hindi', 'English'],
      availability: data.availability || 'available',
      verificationStatus: data.verificationStatus,
      lastVerifiedDate: String(data.lastVerifiedDate || ''),
      isDemo: Boolean(data.isDemo),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function updateRescuerSelfListing(
  uid: string,
  updates: { availability: 'available' | 'busy' | 'offline'; serviceArea: string; city: string }
): Promise<void> {
  const path = `rescuers/${uid}`;
  try {
    await updateDoc(doc(db, 'rescuers', uid), {
      availability: updates.availability,
      serviceArea: updates.serviceArea.slice(0, 200),
      city: updates.city.slice(0, 100),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchRescuerCases(uid: string): Promise<RescueCaseRecord[]> {
  const path = 'rescueCases';
  try {
    const q = query(collection(db, path), where('rescuerId', '==', uid));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        rescuerId: String(data.rescuerId),
        area: String(data.area || ''),
        speciesObserved: String(data.speciesObserved || ''),
        status: data.status,
        incidentNotes: String(data.incidentNotes || ''),
        updatedLabel: data.updatedAt?.toDate ? data.updatedAt.toDate().toLocaleDateString() : 'Recent',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createRescueCase(
  uid: string,
  data: { area: string; speciesObserved: string; status: RescueCaseRecord['status']; incidentNotes: string }
): Promise<void> {
  const path = 'rescueCases';
  try {
    await addDoc(collection(db, path), {
      rescuerId: uid,
      area: data.area.slice(0, 160),
      speciesObserved: data.speciesObserved.slice(0, 120),
      status: data.status,
      incidentNotes: data.incidentNotes.slice(0, 800),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchRescuerRequests(uid: string): Promise<RescueRequestRecord[]> {
  const path = 'rescueRequests';
  try {
    const q = query(collection(db, path), where('rescuerId', '==', uid));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        userId: String(data.userId),
        rescuerId: String(data.rescuerId),
        city: String(data.city || ''),
        situationSummary: String(data.situationSummary || ''),
        status: data.status,
        updatedLabel: data.updatedAt?.toDate ? data.updatedAt.toDate().toLocaleDateString() : 'Recent',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateRescueRequestStatus(
  requestId: string,
  status: RescueRequestRecord['status']
): Promise<void> {
  const path = `rescueRequests/${requestId}`;
  try {
    await updateDoc(doc(db, 'rescueRequests', requestId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// Admin Operations
export async function fetchAdminDashboardData() {
  const [appsSnap, rescuersSnap, hospitalsSnap, sightingsSnap, feedbackSnap, speciesSnap] = await Promise.all([
    getDocs(collection(db, 'rescuerApplications')).catch((e) => handleFirestoreError(e, OperationType.LIST, 'rescuerApplications')),
    getDocs(collection(db, 'rescuers')).catch((e) => handleFirestoreError(e, OperationType.LIST, 'rescuers')),
    getDocs(collection(db, 'hospitals')).catch((e) => handleFirestoreError(e, OperationType.LIST, 'hospitals')),
    getDocs(collection(db, 'sightings')).catch((e) => handleFirestoreError(e, OperationType.LIST, 'sightings')),
    getDocs(collection(db, 'feedback')).catch((e) => handleFirestoreError(e, OperationType.LIST, 'feedback')),
    getDocs(collection(db, 'species')).catch((e) => handleFirestoreError(e, OperationType.LIST, 'species')),
  ]);

  return {
    applications: appsSnap.docs.map((d) => ({ id: d.id, ...d.data() } as RescuerApplicationRecord & Record<string, unknown>)),
    rescuers: rescuersSnap.docs.map((d) => ({ id: d.id, ...d.data() } as RescuerRecord & Record<string, unknown>)),
    hospitals: hospitalsSnap.docs.map((d) => ({ id: d.id, ...d.data() } as HospitalRecord & Record<string, unknown>)),
    sightings: sightingsSnap.docs.map((d) => ({ id: d.id, ...d.data() } as SightingRecord & Record<string, unknown>)),
    feedback: feedbackSnap.docs.map((d) => ({ id: d.id, ...d.data() } as FeedbackRecord & Record<string, unknown>)),
    adminSpecies: speciesSnap.docs.map((d) => ({ id: d.id, ...d.data() } as SpeciesProfile & Record<string, unknown>)),
  };
}

export async function adminApproveRescuerApplication(
  application: RescuerApplicationRecord,
  lat: number,
  lng: number
): Promise<void> {
  const appPath = `rescuerApplications/${application.id}`;
  const rescuerId = application.userId.replace(/[^a-zA-Z0-9_-]/g, '_');
  try {
    await updateDoc(doc(db, 'rescuerApplications', application.id), {
      status: 'approved',
      adminNote: 'Approved by SarpaSaathi Administrator',
      updatedAt: serverTimestamp(),
    });
    await setDoc(doc(db, 'rescuers', rescuerId), {
      id: rescuerId,
      userId: application.userId,
      name: application.name,
      phone: application.phone,
      city: application.city,
      district: application.city,
      state: application.state,
      serviceArea: application.serviceArea,
      lat,
      lng,
      organisation: application.organisation || 'Independent Verified Rescuer',
      experienceYears: 2,
      languages: ['Hindi', 'English'],
      availability: 'available',
      verificationStatus: 'verified',
      lastVerifiedDate: new Date().toISOString().slice(0, 10),
      isDemo: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, appPath);
  }
}

export async function adminRejectRescuerApplication(applicationId: string, reason: string): Promise<void> {
  const path = `rescuerApplications/${applicationId}`;
  try {
    await updateDoc(doc(db, 'rescuerApplications', applicationId), {
      status: 'rejected',
      adminNote: reason.slice(0, 400) || 'Verification requirements incomplete.',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminUpdateRescuerStatus(
  rescuerId: string,
  verificationStatus: 'verified' | 'suspended'
): Promise<void> {
  const path = `rescuers/${rescuerId}`;
  try {
    await updateDoc(doc(db, 'rescuers', rescuerId), {
      verificationStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteRescuer(rescuerId: string): Promise<void> {
  const path = `rescuers/${rescuerId}`;
  try {
    await deleteDoc(doc(db, 'rescuers', rescuerId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminAddHospital(payload: {
  name: string;
  city: string;
  state: string;
  phone: string;
  lat: number;
  lng: number;
  source: string;
}): Promise<void> {
  const id = `hosp_${Date.now()}`;
  const path = `hospitals/${id}`;
  try {
    await setDoc(doc(db, 'hospitals', id), {
      id,
      name: payload.name.slice(0, 180),
      city: payload.city.slice(0, 100),
      district: payload.city.slice(0, 100),
      state: payload.state.slice(0, 100),
      phone: payload.phone.slice(0, 32),
      lat: payload.lat,
      lng: payload.lng,
      source: payload.source.slice(0, 200),
      verificationStatus: 'verified',
      lastVerifiedDate: new Date().toISOString().slice(0, 10),
      isDemo: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function adminModerateSighting(
  sightingId: string,
  moderationStatus: 'approved' | 'rejected'
): Promise<void> {
  const path = `sightings/${sightingId}`;
  try {
    await updateDoc(doc(db, 'sightings', sightingId), {
      moderationStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteSighting(sightingId: string): Promise<void> {
  const path = `sightings/${sightingId}`;
  try {
    await deleteDoc(doc(db, 'sightings', sightingId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminAddSpeciesRecord(payload: {
  commonName: string;
  scientificName: string;
  hindiName: string;
  family: string;
  category: SpeciesProfile['category'];
  medicalSignificance: string;
  conservationStatus: string;
  distribution: string;
  referenceSource: string;
}): Promise<void> {
  const id = payload.scientificName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64) || `sp_${Date.now()}`;
  const path = `species/${id}`;
  try {
    await setDoc(doc(db, 'species', id), {
      id,
      commonName: payload.commonName.slice(0, 120),
      scientificName: payload.scientificName.slice(0, 120),
      hindiName: payload.hindiName.slice(0, 120),
      family: payload.family.slice(0, 80),
      category: payload.category,
      medicalSignificance: payload.medicalSignificance.slice(0, 160),
      conservationStatus: payload.conservationStatus.slice(0, 160),
      distribution: payload.distribution.slice(0, 400),
      regions: ['India'],
      habitats: ['Forests & plains'],
      verified: true,
      referenceSources: [payload.referenceSource.slice(0, 200)],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function adminResolveFeedback(feedbackId: string): Promise<void> {
  const path = `feedback/${feedbackId}`;
  try {
    await updateDoc(doc(db, 'feedback', feedbackId), {
      status: 'resolved',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchLiveAdminSpecies(): Promise<SpeciesProfile[]> {
  const path = 'species';
  try {
    const q = query(collection(db, path), where('verified', '==', true), orderBy('commonName'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        commonName: String(data.commonName || ''),
        scientificName: String(data.scientificName || ''),
        hindiName: String(data.hindiName || 'Information not yet verified.'),
        alternativeRegionalNames: 'Information not yet verified.',
        family: String(data.family || 'Information not yet verified.'),
        category: data.category || 'non_venomous',
        identificationCharacteristics: 'Administrator-managed verified entry.',
        bodyShapeAndSize: 'Information not yet verified.',
        scaleCharacteristics: 'Information not yet verified.',
        colourVariation: 'Information not yet verified.',
        distribution: String(data.distribution || 'Information not yet verified.'),
        regions: Array.isArray(data.regions) ? data.regions : ['India'],
        habitats: Array.isArray(data.habitats) ? data.habitats : ['Information not yet verified.'],
        activityPattern: 'Information not yet verified.',
        diet: 'Information not yet verified.',
        behaviour: 'Information not yet verified.',
        reproduction: 'Information not yet verified.',
        ecologicalRole: 'Information not yet verified.',
        conservationStatus: String(data.conservationStatus || 'Information not yet verified.'),
        conservationSource: 'Administrator verified record',
        medicalSignificance: String(data.medicalSignificance || 'Information not yet verified.'),
        safetyPrecautions: 'Observe from a safe distance. Never approach or handle.',
        similarLookingSpecies: [],
        referenceSources: Array.isArray(data.referenceSources) ? data.referenceSources : [],
        imageUrl: typeof data.imageUrl === 'string' ? data.imageUrl : undefined,
        identificationImages: {
          wholeBody:
            typeof data.imageUrl === 'string' && data.imageUrl
              ? data.imageUrl
              : '/src/assets/images/species_spectacled_cobra_1795691048298.jpg',
          scales: '/src/assets/images/naja_naja_scales_1795694526757.jpg',
          eyes: '/src/assets/images/naja_naja_eyes_1795694528510.jpg',
          tail: '/src/assets/images/naja_naja_tail_1795694530551.jpg',
        },
        verified: Boolean(data.verified),
        dataOrigin: 'admin_managed',
      } as SpeciesProfile;
    });
  } catch {
    return [];
  }
}
