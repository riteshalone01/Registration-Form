import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getDatabase, ref, get, set, push } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyDCyZeIVYSJLIK2hAkwGFqubW55UTXunEY",
  authDomain: "fir-console-b2489.firebaseapp.com",
  databaseURL: "https://fir-console-b2489-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "fir-console-b2489",
  storageBucket: "fir-console-b2489.firebasestorage.app",
  messagingSenderId: "266803189292",
  appId: "1:266803189292:web:86be18d9d031d3ad10e389",
  measurementId: "G-1Q27GFCYC6"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const analytics = getAnalytics(app);

// --- बाकी कोड (कैलकुलेटर और फॉर्म फंक्शन) यहाँ से शुरू होता है ---

const display = document.getElementById('display');
const btnContainer = document.getElementById('btns');
const nameInput = document.getElementById('userName');

// डिवाइस और IP की जानकारी के लिए
async function getVisitorInfo() {
    try {
        let response = await fetch('https://api.ipify.org?format=json');
        let data = await response.json();
        return { ip: data.ip, device: navigator.userAgent };
    } catch {
        return { ip: "Unknown", device: "Unknown" };
    }
}

// कैलकुलेटर लॉजिक
async function handleInput(val) {
    if(val === '=') {
        try {
            let calculation = display.value;
            let result = eval(display.value);
            display.value = result;
            let info = await getVisitorInfo();
            push(ref(db, 'history'), {
                visitorName: nameInput.value || "Anonymous",
                calc: calculation,
                res: result,
                time: new Date().toLocaleString(),
                ipAddress: info.ip,
                deviceInfo: info.device
            });
        } catch { display.value = 'Error'; }
    } else {
        display.value = display.value === '0' ? val : display.value + val;
    }
}

// रजिस्ट्रेशन फॉर्म लॉजिक
window.saveData = function() {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const gender = document.querySelector('input[name="Gender"]:checked')?.value;

    if(name && email && password && gender) {
        push(ref(db, 'registrations'), {
            fullName: name,
            email: email,
            password: password,
            gender: gender,
            timestamp: new Date().toLocaleString()
        }).then(() => {
            alert("Registration Successful!");
        });
    } else {
        alert("कृपया सभी जानकारी भरें!");
    }
};