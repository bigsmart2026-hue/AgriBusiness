import { create } from 'zustand'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth'
import {
  doc, getDoc, setDoc, updateDoc, collection, getDocs,
} from 'firebase/firestore'
import { auth, db } from '../lib/firebase'
import { ROLES } from '../lib/roles'

const FIREBASE_ERRORS = {
  'auth/user-not-found': 'No account found with this email address.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/invalid-credential': 'Invalid email or password. Please try again.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password': 'Password should be at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Please try again later.',
  'auth/network-request-failed': 'Network error. Please check your connection.',
}

function friendlyError(code) {
  return FIREBASE_ERRORS[code] || 'Something went wrong. Please try again.'
}

const DEMO_USERS = [
  { email: 'admin@agribusiness.com', password: 'admin123', name: 'Super Admin', role: ROLES.SUPER_ADMIN },
  { email: 'farm@agribusiness.com', password: 'farm123', name: 'Farm Manager', role: ROLES.FARM_MANAGER },
  { email: 'inventory@agribusiness.com', password: 'inv123', name: 'Inventory Manager', role: ROLES.INVENTORY_MANAGER },
  { email: 'sales@agribusiness.com', password: 'sales123', name: 'Sales Staff', role: ROLES.SALES_STAFF },
  { email: 'accountant@agribusiness.com', password: 'acc123', name: 'Accountant', role: ROLES.ACCOUNTANT },
  { email: 'delivery@agribusiness.com', password: 'del123', name: 'Delivery Staff', role: ROLES.DELIVERY_STAFF },
]

export const useAuthStore = create((set, get) => ({
  user: null,
  profile: null,
  loading: true,
  error: null,

  init: () => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user) {
        set({ user, loading: true })
        try {
          await get().fetchProfile(user)
        } catch (e) {
          console.error('Profile fetch error:', e)
        }
        set({ loading: false })
      } else {
        set({ user: null, profile: null, loading: false })
      }
    })
    return unsub
  },

  fetchProfile: async (user) => {
    if (!user) return
    try {
      const docRef = doc(db, 'users', user.uid)
      const snap = await getDoc(docRef)
      if (snap.exists()) {
        set({ profile: { uid: user.uid, email: user.email, ...snap.data() } })
        return
      }
    } catch (e) {
      console.warn('Firestore unavailable, using local profile:', e.message)
    }
    // Fallback: check demo users or build from auth user
    const demo = DEMO_USERS.find((u) => u.email === user.email)
    if (demo) {
      const profile = {
        uid: user.uid,
        email: user.email,
        name: demo.name,
        role: demo.role,
        createdAt: new Date().toISOString(),
      }
      try { await setDoc(doc(db, 'users', user.uid), profile) } catch { /* profile sync is best-effort */ }
      set({ profile })
    } else {
      const profile = {
        uid: user.uid,
        email: user.email,
        name: user.displayName || user.email?.split('@')[0] || 'User',
        role: ROLES.CUSTOMER,
        createdAt: new Date().toISOString(),
      }
      try { await setDoc(doc(db, 'users', user.uid), profile) } catch { /* profile sync is best-effort */ }
      set({ profile })
    }
  },

  login: async (email, password) => {
    set({ loading: true, error: null })
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password)
      await get().fetchProfile(cred.user)
      set({ loading: false })
      return true
    } catch (err) {
      const code = err.code || ''
      set({ error: friendlyError(code), loading: false })
      return false
    }
  },

  register: async (email, password, name) => {
    set({ loading: true, error: null })
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      if (name) await updateProfile(cred.user, { displayName: name })
      const profile = {
        uid: cred.user.uid,
        email: cred.user.email,
        name: name || email.split('@')[0],
        role: ROLES.CUSTOMER,
        createdAt: new Date().toISOString(),
      }
      await setDoc(doc(db, 'users', cred.user.uid), profile)
      set({ profile, loading: false })
      return true
    } catch (err) {
      const code = err.code || ''
      set({ error: friendlyError(code), loading: false })
      return false
    }
  },

  sendPasswordReset: async (email) => {
    set({ error: null, loading: true })
    try {
      await sendPasswordResetEmail(auth, email)
      set({ loading: false })
      return true
    } catch (err) {
      const code = err.code || ''
      set({ error: friendlyError(code), loading: false })
      return false
    }
  },

  updateRole: async (uid, role) => {
    try {
      await updateDoc(doc(db, 'users', uid), { role })
      // Refresh if current user
      if (get().user?.uid === uid) {
        await get().fetchProfile(get().user)
      }
      return true
    } catch (err) {
      set({ error: err.message })
      return false
    }
  },

  updateProfile: async (updates) => {
    const user = get().user
    if (!user) return false
    try {
      await updateDoc(doc(db, 'users', user.uid), updates)
      await get().fetchProfile(user)
      return true
    } catch (err) {
      set({ error: err.message })
      return false
    }
  },

  getAllUsers: async () => {
    try {
      const snap = await getDocs(collection(db, 'users'))
      return snap.docs.map((d) => ({ uid: d.id, ...d.data() }))
    } catch (err) {
      console.error('Failed to fetch users:', err)
      return []
    }
  },

  logout: async () => {
    try {
      await signOut(auth)
      set({ user: null, profile: null, error: null })
    } catch (err) {
      set({ error: err.message })
    }
  },

  clearError: () => set({ error: null }),
}))

export { DEMO_USERS }
