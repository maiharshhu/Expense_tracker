// Import Firebase SDKs (v10 modular)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, deleteDoc, doc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// Import generated config
import { firebaseConfig } from "./config.js";

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// DOM Elements
const authSection = document.getElementById('auth-section');
const dashboardSection = document.getElementById('dashboard-section');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const userNameEl = document.getElementById('user-name');
const expenseForm = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');
const totalAmountEl = document.getElementById('total-amount');
const emptyState = document.getElementById('empty-state');

let currentUid = null;
let unsubscribeSnapshot = null;

// --- Authentication ---
loginBtn.addEventListener('click', async () => {
  const provider = new GoogleAuthProvider();
  try {
    await signInWithPopup(auth, provider);
  } catch (error) {
    console.error("Login failed:", error);
    alert("Login failed. Check console for details.");
  }
});

logoutBtn.addEventListener('click', () => signOut(auth));

onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUid = user.uid;
    userNameEl.textContent = user.displayName;
    authSection.classList.add('hidden');
    dashboardSection.classList.remove('hidden');
    loadExpenses();
  } else {
    currentUid = null;
    authSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
    if (unsubscribeSnapshot) unsubscribeSnapshot();
  }
});

// --- Firestore Data Logic ---
expenseForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const desc = document.getElementById('desc').value;
  const amount = parseFloat(document.getElementById('amount').value);

  try {
    // Maps to: users/{uid}/expenses/{docId}
    const expensesRef = collection(db, 'users', currentUid, 'expenses');
    await addDoc(expensesRef, {
      description: desc,
      amount: amount,
      createdAt: serverTimestamp()
    });
    expenseForm.reset();
  } catch (error) {
    console.error("Error adding expense: ", error);
  }
});

function loadExpenses() {
  const expensesRef = collection(db, 'users', currentUid, 'expenses');
  const q = query(expensesRef, orderBy('createdAt', 'desc'));

  unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
    expenseList.innerHTML = '';
    let total = 0;

    if (snapshot.empty) {
      expenseList.appendChild(emptyState);
      totalAmountEl.textContent = "0.00";
      return;
    }

    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      total += data.amount;

      const li = document.createElement('li');
      li.className = "flex justify-between items-center bg-gray-50 p-3 rounded border-l-4 border-indigo-500 shadow-sm";
      li.innerHTML = `
        <div>
          <p class="font-medium text-gray-800">${data.description}</p>
        </div>
        <div class="flex items-center gap-4">
          <span class="font-bold text-gray-700">$${data.amount.toFixed(2)}</span>
          <button class="text-red-500 hover:text-red-700 font-bold px-2 delete-btn" data-id="${docSnap.id}">✕</button>
        </div>
      `;
      expenseList.appendChild(li);
    });

    totalAmountEl.textContent = total.toFixed(2);

    // Attach delete listeners
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const id = e.target.getAttribute('data-id');
        await deleteDoc(doc(db, 'users', currentUid, 'expenses', id));
      });
    });
  });
}