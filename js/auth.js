// Authentication Module
import { auth, db } from './firebase-config.js';
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged 
} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { doc, setDoc, getDoc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { logAction, showToast } from './logger.js';

// Check authentication state on all pages
onAuthStateChanged(auth, async (user) => {
    const userMenu = document.getElementById('userMenu');
    const authButtons = document.getElementById('authButtons');
    const mobileAuthButtons = document.getElementById('mobileAuthButtons');
    const adminLink = document.getElementById('adminLink');
    
    if (user) {
        // User is signed in
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const userData = userDoc.data();
        
        if (userMenu) userMenu.classList.remove('hidden');
        if (authButtons) authButtons.classList.add('hidden');
        if (mobileAuthButtons) mobileAuthButtons.classList.add('hidden');
        
        const userName = document.getElementById('userName');
        if (userName) {
            userName.textContent = userData?.name?.split(' ')[0] || 'Account';
        }
        
        // Show admin link if user is admin
        if (adminLink && userData?.role === 'admin') {
            adminLink.classList.remove('hidden');
        }
        
        // Setup user menu dropdown
        const userMenuBtn = document.getElementById('userMenuBtn');
        const dropdownMenu = document.getElementById('dropdownMenu');
        
        if (userMenuBtn && dropdownMenu) {
            userMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdownMenu.classList.toggle('hidden');
            });
            
            document.addEventListener('click', () => {
                dropdownMenu.classList.add('hidden');
            });
        }
    } else {
        // User is signed out
        if (userMenu) userMenu.classList.add('hidden');
        if (authButtons) authButtons.classList.remove('hidden');
        if (mobileAuthButtons) mobileAuthButtons.classList.remove('hidden');
    }
});

// Logout handler
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        try {
            const user = auth.currentUser;
            await logAction('logout', user?.uid, 'user');
            await signOut(auth);
            showToast('Success', 'Logged out successfully', 'success');
            window.location.href = '/catering-system/index.html';
        } catch (error) {
            console.error('Logout error:', error);
            showToast('Error', 'Failed to logout', 'error');
        }
    });
}

// Get current user data
export async function getCurrentUser() {
    const user = auth.currentUser;
    if (!user) return null;
    
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    return { ...userDoc.data(), uid: user.uid, email: user.email };
}

// Check if user is admin
export async function isAdmin() {
    const userData = await getCurrentUser();
    return userData?.role === 'admin';
}

export { auth, db };