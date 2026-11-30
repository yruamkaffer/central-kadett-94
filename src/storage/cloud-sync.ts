import { doc, runTransaction, setDoc, type Firestore } from "firebase/firestore";
import { applyMarco2, emptyState, marco1State, type AppState } from "./local-db";

type CloudRow = {
  data: unknown;
  schemaVersion: number;
  updatedAt: string;
};

export type CloudLoadResult = {
  state: AppState;
  updatedAt: string;
  migratedLocalData: boolean;
};

export function isAppState(value: unknown): value is AppState {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<AppState>;
  return candidate.schemaVersion === 1
    && !!candidate.vehicle
    && Array.isArray(candidate.issues)
    && Array.isArray(candidate.services)
    && Array.isArray(candidate.components)
    && Array.isArray(candidate.quotes)
    && Array.isArray(candidate.fuel)
    && !!candidate.settings;
}

export function hasUserData(state: AppState) {
  return state.vehicle.currentMileage !== null
    || state.issues.length > 0
    || state.services.length > 0
    || state.components.length > 0
    || state.quotes.length > 0
    || state.fuel.length > 0
    || state.settings.demoMode;
}

function mergeSeededById<T extends { id: string }>(seeded: T[], current: T[] | undefined): T[] {
  const currentItems = current ?? [];
  const currentIds = new Set(currentItems.map((item) => item.id));
  return [
    ...currentItems,
    ...seeded.filter((item) => !currentIds.has(item.id)),
  ];
}

export function normalizeState(state: AppState): AppState {
  return applyMarco2({
    ...state,
    vehicle: {
      ...state.vehicle,
      ...Object.fromEntries(Object.entries(marco1State.vehicle).filter(([key]) => !(key in state.vehicle))),
    },
    issues: mergeSeededById(marco1State.issues, state.issues),
    services: mergeSeededById(marco1State.services, state.services),
    components: mergeSeededById(marco1State.components, state.components),
    quotes: state.quotes ?? [],
    fuel: state.fuel ?? [],
    library: mergeSeededById(marco1State.library, state.library),
    timeline: mergeSeededById(marco1State.timeline, state.timeline),
    media: mergeSeededById(marco1State.media, state.media),
  });
}

export async function loadOrCreateCloudState(
  db: Firestore,
  userId: string,
  localState: AppState,
): Promise<CloudLoadResult> {
  const stateDoc = doc(db, "userAppState", userId);
  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(stateDoc);
    const row = snapshot.exists() ? snapshot.data() as CloudRow : undefined;
    const existing = isAppState(row?.data) ? row.data : undefined;
    const state = existing
      ? normalizeState(existing)
      : hasUserData(localState) ? normalizeState(localState) : emptyState;

    if (existing && row && JSON.stringify(state) === JSON.stringify(existing)) {
      return { state: existing, updatedAt: row.updatedAt, migratedLocalData: false };
    }

    const updatedAt = new Date().toISOString();
    transaction.set(stateDoc, { data: state, schemaVersion: state.schemaVersion, updatedAt }, { merge: true });
    return { state, updatedAt, migratedLocalData: !existing && hasUserData(localState) };
  });
}

export async function saveCloudState(db: Firestore, userId: string, state: AppState) {
  const updatedAt = new Date().toISOString();
  await setDoc(doc(db, "userAppState", userId), {
    data: state,
    schemaVersion: state.schemaVersion,
    updatedAt,
  });
  return updatedAt;
}
