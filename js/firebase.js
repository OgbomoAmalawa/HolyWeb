/* ==========================================
   LIVING TESTIMONIES
   Firebase Configuration
========================================== */

/*
==============================================
REPLACE THIS CONFIG WITH YOUR OWN
==============================================
*/

/*const firebaseConfig = {

    apiKey: "AIzaSyDciwzVy805JQBOjtTGJtDnW0teUtqzT9U",

    authDomain: "testimonies-b0319.firebaseapp.com",

    projectId: "testimonies-b0319",

    storageBucket: "testimonies-b0319.firebasestorage.app",

    messagingSenderId: "957609280458",

    appId: "1:957609280458:web:ada2856c85fdac98268533",

};*/

/* ==========================================
   Initialize Firebase

    apiKey: "AIzaSyDciwzVy805JQBOjtTGJtDnW0teUtqzT9U",
  authDomain: "testimonies-b0319.firebaseapp.com",
  projectId: "testimonies-b0319",
  storageBucket: "testimonies-b0319.firebasestorage.app",
  messagingSenderId: "957609280458",
  appId: "1:957609280458:web:ada2856c85fdac98268533",
  measurementId: "G-FZ12M23SNN"
========================================== */
/* ==========================================
   FIREBASE CONFIGURATION
========================================== */

const firebaseConfig = {

    apiKey: "AIzaSyDciwzVy805JQBOjtTGJtDnW0teUtqzT9U",

    authDomain: "testimonies-b0319.firebaseapp.com",

    projectId: "testimonies-b0319",

    storageBucket: "testimonies-b0319.firebasestorage.app",

    messagingSenderId: "957609280458",

    appId: "1:957609280458:web:ada2856c85fdac98268533",

    measurementId: "G-FZ12M23SNN"

};

/* ==========================================
   INITIALIZE FIREBASE
========================================== */

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();

/* ==========================================
   COLLECTIONS
========================================== */

const testimoniesCollection = db.collection("testimonies");

const commentsCollection = db.collection("comments");

/* ==========================================
   READY
========================================== */

console.log("✅ Firebase Connected");