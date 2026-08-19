import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { auth, db } from './firebase'
import { DEMO_USERS } from '../store/authStore'

export async function seedDemoUsers() {
  const results = []
  for (const u of DEMO_USERS) {
    try {
      const cred = await createUserWithEmailAndPassword(auth, u.email, u.password)
      await setDoc(doc(db, 'users', cred.user.uid), {
        name: u.name,
        role: u.role,
        email: u.email,
        createdAt: new Date().toISOString(),
      })
      results.push({ email: u.email, status: 'created' })
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        results.push({ email: u.email, status: 'already exists' })
      } else {
        results.push({ email: u.email, status: 'error', error: err.message })
      }
    }
  }
  return results
}
