const axios = require('axios');
const API_URL = 'http://localhost:5000/api';

async function runTests() {
    console.log('🧪 Starting Advanced API Tests...\n');

    let userToken = '';
    let adminToken = '';
    let designId = '';
    const timestamp = Date.now();
    const userName = 'Elite Creator';
    const userEmail = `creator${timestamp}@example.com`;
    const password = 'password123';
    const adminEmail = 'admin@gmail.com';
    const adminPassword = 'admin123';

    const log = (msg, success = true) => console.log(`${success ? '✅' : '❌'} ${msg}`);

    try {
        // 1. User Registration
        const regRes = await axios.post(`${API_URL}/auth/register`, { name: userName, email: userEmail, password });
        userToken = regRes.data.token;
        log('User Registration');

        // 2. User Login
        const loginRes = await axios.post(`${API_URL}/auth/login`, { email: userEmail, password });
        log('User Login');

        // 3. Admin Login
        const adminRes = await axios.post(`${API_URL}/auth/admin/login`, { email: adminEmail, password: adminPassword });
        adminToken = adminRes.data.token;
        log('Admin Login');

        // 4. Create Design (User)
        const designRes = await axios.post(`${API_URL}/designs`, {
            title: 'Neon Ronin',
            traits: { body: 70, hair: 30, outfit: 85, mood: 'bold', palette: ['#ff00ff', '#00ffff'] },
            svg: '<svg>Neon Ronin</svg>'
        }, { headers: { Authorization: `Bearer ${userToken}` } });
        designId = designRes.data._id;
        log('Create Design');

        // 5. List Designs (User)
        await axios.get(`${API_URL}/designs`, { headers: { Authorization: `Bearer ${userToken}` } });
        log('List Designs (User)');

        // 6. Admin: Get Analytics
        const analyticsRes = await axios.get(`${API_URL}/admin/analytics`, { headers: { Authorization: `Bearer ${adminToken}` } });
        log(`Admin Analytics (Users: ${analyticsRes.data.stats.users}, Designs: ${analyticsRes.data.stats.designs})`);

        // 7. Admin: List Users
        await axios.get(`${API_URL}/admin/users`, { headers: { Authorization: `Bearer ${adminToken}` } });
        log('Admin List Users');

        // 8. AI Suggest (User)
        const aiRes = await axios.post(`${API_URL}/ai/suggest`, {
            mode: 'personality',
            traits: { mood: 'mysterious' },
            notes: 'dark fantasy'
        }, { headers: { Authorization: `Bearer ${userToken}` } });
        log(`AI personality Suggestion Received`);

        // 9. Cleanup: Delete Design (User)
        await axios.delete(`${API_URL}/designs/${designId}`, { headers: { Authorization: `Bearer ${userToken}` } });
        log('Delete Design (User Cleanup)');

        console.log('\n✨ ALL MAJOR API ENDPOINTS VERIFIED SUCCESSFULLY ✨');
    } catch (e) {
        console.log(`\n❌ TEST FAILED: ${e.response?.status} - ${JSON.stringify(e.response?.data || e.message)}`);
        process.exit(1);
    }
}

runTests();
