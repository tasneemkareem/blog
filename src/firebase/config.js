import { initializeApp} from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyC-WhM2BYYg42UVRQlSPxTSHgNDWBxbjLg",
  authDomain: "blog-2cd10.firebaseapp.com",
  projectId: "blog-2cd10",
  storageBucket: "blog-2cd10.firebasestorage.app",
  messagingSenderId: "828043580854",
  appId: "1:828043580854:web:6d9eab7d8507cba4881d17"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
