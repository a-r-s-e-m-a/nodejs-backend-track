
async function testServer() {
    const response = await fetch('http://localhost:3000/health');

    const data = await response.json();

    console.log('Status Code:', response.status);
    console.log('Response:', data);
}

testServer();
