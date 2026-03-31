// Logging System
import { db } from './firebase-config.js';
import { collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

/**
 * Log user/admin actions to Firestore
 * @param {string} actionType - Type of action performed
 * @param {string} userId - User ID
 * @param {string} role - User role (user/admin)
 * @param {object} details - Additional details about the action
 */
export async function logAction(actionType, userId, role, details = {}) {
    try {
        const logData = {
            action: actionType,
            userId: userId || 'anonymous',
            role: role || 'user',
            timestamp: serverTimestamp(),
            details: details
        };
        
        // Log to console for development
        console.log('📝 LOG:', {
            ...logData,
            timestamp: new Date().toISOString()
        });
        
        // Save to Firestore
        await addDoc(collection(db, 'logs'), logData);
    } catch (error) {
        console.error('Error logging action:', error);
    }
}

/**
 * Show toast notification
 * @param {string} title - Toast title
 * @param {string} message - Toast message
 * @param {string} type - Toast type (success/error/info)
 */
export function showToast(title, message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastIcon = document.getElementById('toastIcon');
    const toastTitle = document.getElementById('toastTitle');
    const toastMessage = document.getElementById('toastMessage');
    
    if (!toast) return;
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️'
    };
    
    toastIcon.textContent = icons[type] || icons.info;
    toastTitle.textContent = title;
    toastMessage.textContent = message;
    
    toast.classList.remove('hidden', 'translate-x-full');
    
    setTimeout(() => {
        toast.classList.add('translate-x-full');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 300);
    }, 3000);
}