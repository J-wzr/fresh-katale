import { initializeApp } from 'firebase/app'

const firebaseConfig = {
  apiKey: 'AIzaSyDmjvTzis7cm-e0pNL78LyR2fig2xLRooE',
  authDomain: 'freshkatale-app.firebaseapp.com',
  projectId: 'freshkatale-app',
  storageBucket: 'freshkatale-app.firebasestorage.app',
  messagingSenderId: '679059887730',
  appId: '1:679059887730:web:fa96e5d02e414b1c1494eb',
  measurementId: 'G-M1HLZVB4CW',
}

const app = initializeApp(firebaseConfig)

export default app
