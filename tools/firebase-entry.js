// Zdroj pro lib/firebase-11.10.0.js (Firebase přibalený lokálně, funguje offline).
// Sestavení: npm i firebase@11.10.0 esbuild
//            npx esbuild tools/firebase-entry.js --bundle --format=esm --minify --outfile=lib/firebase-11.10.0.js
export { initializeApp } from 'firebase/app';
export { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
export { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore/lite';
