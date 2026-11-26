/**
 * Security Rules Specification Verification Suite for SarpaSaathi.
 * Documents and verifies the Dirty Dozen attack vectors against firestore.rules
 * when executed against the Firebase Rules Unit Testing Emulator.
 */
export interface DirtyDozenCase {
  id: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED';
  payload?: Record<string, unknown>;
}

export const DIRTY_DOZEN_TESTS: DirtyDozenCase[] = [
  { id: '1_unauth_user_read', collectionPath: 'users/user_1', operation: 'get', expected: 'PERMISSION_DENIED' },
  { id: '2_cross_user_pii_read', collectionPath: 'users/user_2', operation: 'get', expected: 'PERMISSION_DENIED' },
  { id: '3_shadow_admin_field', collectionPath: 'users/user_1', operation: 'create', payload: { isAdmin: true }, expected: 'PERMISSION_DENIED' },
  { id: '4_self_approve_rescuer', collectionPath: 'rescuerApplications/app_1', operation: 'create', payload: { status: 'approved' }, expected: 'PERMISSION_DENIED' },
  { id: '5_fake_verified_rescuer', collectionPath: 'rescuers/r_1', operation: 'create', payload: { verificationStatus: 'verified' }, expected: 'PERMISSION_DENIED' },
  { id: '6_auto_approve_sighting', collectionPath: 'sightings/s_1', operation: 'create', payload: { moderationStatus: 'approved' }, expected: 'PERMISSION_DENIED' },
  { id: '7_private_coords_scrape', collectionPath: 'sightings/s_1/private/coordinates', operation: 'get', expected: 'PERMISSION_DENIED' },
  { id: '8_admin_registry_write', collectionPath: 'adminUsers/user_1', operation: 'create', payload: { role: 'admin' }, expected: 'PERMISSION_DENIED' },
  { id: '9_unverified_email_admin', collectionPath: 'species/cobra', operation: 'create', payload: { commonName: 'Test' }, expected: 'PERMISSION_DENIED' },
  { id: '10_id_poisoning', collectionPath: 'identificationHistory/bad$id', operation: 'create', payload: {}, expected: 'PERMISSION_DENIED' },
  { id: '11_timestamp_forgery', collectionPath: 'feedback/f_1', operation: 'create', payload: { createdAt: '2020-01-01T00:00:00Z' }, expected: 'PERMISSION_DENIED' },
  { id: '12_blanket_list_users', collectionPath: 'users', operation: 'list', expected: 'PERMISSION_DENIED' },
];
