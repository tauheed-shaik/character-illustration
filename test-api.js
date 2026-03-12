const axios = require('axios');
const baseURL = 'http://localhost:5000';

async function testAll() {
    console.log('🚀 Starting API Comprehensive Test Suite...\n');
    let results = [];

    const log = (name, status, details = '') => {
        const icon = status === 'PASS' ? '✅' : '❌';
        console.log(`${icon} [${status}] ${name}${details ? ` - ${details}` : ''}`);
        results.push({ name, status, details });
    };

    let userToken = '';
    let adminToken = '';
    let testDesignId = '';
    let testUserId = '';

    try {
        // 1. Root
        const root = await axios.get(`${baseURL}/`);
        log('GET /', 'PASS', root.data);

        // 2. Auth - Register
        const email = `test_${Date.now()}@example.com`;
        const reg = await axios.post(`${baseURL}/api/auth/register`, {
            name: 'Test Voyager',
            email,
            password: 'password123'
        });
        log('POST /api/auth/register', 'PASS', `Created user: ${email}`);

        // 3. Auth - Login
        const login = await axios.post(`${baseURL}/api/auth/login`, {
            email,
            password: 'password123'
        });
        userToken = login.data.token;
        log('POST /api/auth/login', 'PASS', 'Retrieved JWT');

        // 4. Auth - Admin Login
        // Note: Assumes an admin exists or uses known credentials
        try {
            const adminLogin = await axios.post(`${baseURL}/api/auth/admin/login`, {
                email: 'admin@procedural.com',
                password: 'admin'
            });
            adminToken = adminLogin.data.token;
            log('POST /api/auth/admin/login', 'PASS', 'Admin Access Granted');
        } catch (e) {
            log('POST /api/auth/admin/login', 'FAIL', 'Admin credentials invalid or not seeded');
        }

        const userHeaders = { headers: { Authorization: `Bearer ${userToken}` } };
        const adminHeaders = { headers: { Authorization: `Bearer ${adminToken}` } };

        // 5. Designs - Create
        const design = await axios.post(`${baseURL}/api/designs`, {
            title: 'Test Specimen 01',
            traits: { hairStyle: 1, skinColor: '#ffccaa' },
            svg: '<svg>Test</svg>',
            tags: ['TEST_UNIT']
        }, userHeaders);
        testDesignId = design.data._id;
        log('POST /api/designs', 'PASS', `Created design: ${testDesignId}`);

        // 6. Designs - List
        const list = await axios.get(`${baseURL}/api/designs`, userHeaders);
        log('GET /api/designs', 'PASS', `${list.data.length} designs found`);

        // 7. Designs - Get
        const detail = await axios.get(`${baseURL}/api/designs/${testDesignId}`, userHeaders);
        log('GET /api/designs/:id', 'PASS', detail.data.title);

        // 8. Designs - Update
        await axios.patch(`${baseURL}/api/designs/${testDesignId}`, { title: 'Updated Specimen' }, userHeaders);
        log('PATCH /api/designs/:id', 'PASS', 'Title updated');

        // 9. AI - Suggest
        if (userToken) {
            const suggest = await axios.post(`${baseURL}/api/ai/suggest`, { prompt: 'A robotic warrior' }, userHeaders);
            log('POST /api/ai/suggest', 'PASS', 'AI logic retrieved');
        }

        // 10. AI - Generate Image
        if (userToken) {
            try {
                const gen = await axios.post(`${baseURL}/api/ai/generate-image`, { prompt: 'cyberpunk avatar' }, userHeaders);
                log('POST /api/ai/generate-image', 'PASS', 'Image synthesis triggered');
            } catch (e) {
                log('POST /api/ai/generate-image', 'FAIL', e.message);
            }
        }

        // 11. Public - Models & Stats
        const models = await axios.get(`${baseURL}/api/free/models`);
        log('GET /api/free/models', 'PASS', `${models.data.length} models available`);
        const stats = await axios.get(`${baseURL}/api/free/stats`);
        log('GET /api/free/stats', 'PASS', 'Usage metrics retrieved');

        // 12. Admin - Analytics
        if (adminToken) {
            const analytics = await axios.get(`${baseURL}/api/admin/analytics`, adminHeaders);
            log('GET /api/admin/analytics', 'PASS', 'Systems intel retrieved');
        }

        // 13. Admin - Users
        if (adminToken) {
            const users = await axios.get(`${baseURL}/api/admin/users`, adminHeaders);
            testUserId = users.data[0]._id;
            log('GET /api/admin/users', 'PASS', `${users.data.length} registered users`);
        }

        // 14. Designs - Delete (User)
        await axios.delete(`${baseURL}/api/designs/${testDesignId}`, userHeaders);
        log('DELETE /api/designs/:id', 'PASS', 'Cleaning up design');

        console.log('\n✨ All tests completed successfully!');

    } catch (error) {
        console.error('\n❌ Critical Failure:', error.response?.data || error.message);
    }
}

testAll();
