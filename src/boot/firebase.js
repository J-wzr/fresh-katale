// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyAY9MkCy7JuMhiBgWm2gEtvYrMUbM2lgks',
  authDomain: 'fresh-katale.firebaseapp.com',
  projectId: 'fresh-katale',
  storageBucket: 'fresh-katale.firebasestorage.app',
  messagingSenderId: '242472773088',
  appId: '1:242472773088:web:9dc4ba1d1589a6d830b785',
  measurementId: 'G-KCEHB8M5HW',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const analytics = getAnalytics(app)
