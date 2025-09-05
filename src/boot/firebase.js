// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyDmjvTzis7cm-e0pNL78LyR2fig2xLRooE',
  authDomain: 'freshkatale-app.firebaseapp.com',
  projectId: 'freshkatale-app',
  storageBucket: 'freshkatale-app.firebasestorage.app',
  messagingSenderId: '679059887730',
  appId: '1:679059887730:web:fa96e5d02e414b1c1494eb',
  measurementId: 'G-M1HLZVB4CW',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const analytics = getAnalytics(app)
