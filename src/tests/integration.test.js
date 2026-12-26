async function runIntegrationTests() {
    const baseUrl = 'http://localhost:3000/api/v1';
    let adminToken = '';
    let passengerToken = '';
    let airplaneId = null;
    let flightId = null;
    let bookingId = null;
    let seat1Id = null;
    let seat2Id = null;

    try {
        console.log('==================================================');
        console.log('       STARTING INTEGRATION TESTS                ');
        console.log('==================================================');

        // 1. Sign Up Admin
        console.log('\nStep 1: Sign up Admin');
        const adminEmail = `admin_${Date.now()}@airline.com`;
        const signupAdmin = await fetch(`${baseUrl}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: adminEmail, password: 'adminpassword', role: 'admin' })
        });
        const signupAdminData = await signupAdmin.json();
        console.log('Signup Admin Status:', signupAdmin.status);

        // 2. Sign In Admin
        console.log('\nStep 2: Sign in Admin');
        const signinAdmin = await fetch(`${baseUrl}/auth/signin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: adminEmail, password: 'adminpassword' })
        });
        const signinAdminData = await signinAdmin.json();
        adminToken = signinAdminData.data.accessToken;
        console.log('Signin Admin Status:', signinAdmin.status);

        // 3. Sign Up Passenger
        console.log('\nStep 3: Sign up Passenger');
        const passengerEmail = `passenger_${Date.now()}@airline.com`;
        const signupPassenger = await fetch(`${baseUrl}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: passengerEmail, password: 'passengerpassword', role: 'passenger' })
        });
        console.log('Signup Passenger Status:', signupPassenger.status);

        // 4. Sign In Passenger
        console.log('\nStep 4: Sign in Passenger');
        const signinPassenger = await fetch(`${baseUrl}/auth/signin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: passengerEmail, password: 'passengerpassword' })
        });
        const signinPassengerData = await signinPassenger.json();
        passengerToken = signinPassengerData.data.accessToken;
        console.log('Signin Passenger Status:', signinPassenger.status);

        // 5. Create Airplane (Admin only)
        console.log('\nStep 5: Create Airplane');
        const createAirplane = await fetch(`${baseUrl}/airplanes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-access-token': adminToken },
            body: JSON.stringify({ modelNumber: 'AirbusA320', capacity: 10 })
        });
        const airplaneData = await createAirplane.json();
        airplaneId = airplaneData.data.id;
        console.log('Create Airplane Status:', createAirplane.status, 'Airplane ID:', airplaneId);

        // 6. Create Airports JFK and LAX
        console.log('\nStep 6: Create Airports JFK and LAX');
        await fetch(`${baseUrl}/airports`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-access-token': adminToken },
            body: JSON.stringify({ name: 'JFK Airport', code: 'JFK', city: 'New York' })
        });
        await fetch(`${baseUrl}/airports`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-access-token': adminToken },
            body: JSON.stringify({ name: 'LAX Airport', code: 'LAX', city: 'Los Angeles' })
        });
        console.log('Airports created');

        // 7. Create Flight (30 hours from now)
        console.log('\nStep 7: Create Flight from JFK to LAX');
        const depTime = new Date();
        depTime.setHours(depTime.getHours() + 30);
        const arrTime = new Date(depTime);
        arrTime.setHours(arrTime.getHours() + 5);

        const createFlight = await fetch(`${baseUrl}/flights`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-access-token': adminToken },
            body: JSON.stringify({
                flightNumber: `UA${Date.now().toString().slice(-4)}`,
                airplaneId: airplaneId,
                departureAirportId: 'JFK',
                arrivalAirportId: 'LAX',
                departureTime: depTime.toISOString(),
                arrivalTime: arrTime.toISOString(),
                price: 250.00
            })
        });
        const flightData = await createFlight.json();
        flightId = flightData.data.id;
        console.log('Create Flight Status:', createFlight.status, 'Flight ID:', flightId);

        // 8. Fetch Flight Seat Map
        console.log('\nStep 8: Get Seat Map for Flight');
        const getSeats = await fetch(`${baseUrl}/seats/flight/${flightId}`);
        const seatsData = await getSeats.json();
        seat1Id = seatsData.data[0].seatId;
        seat2Id = seatsData.data[1].seatId;
        console.log('Seat 1 ID:', seat1Id, 'Seat 2 ID:', seat2Id);

        // 9. Book Flight (Passenger)
        console.log('\nStep 9: Reserve Booking (Pending Payment)');
        const createBooking = await fetch(`${baseUrl}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-access-token': passengerToken
            },
            body: JSON.stringify({
                flightId: flightId,
                passengers: [
                    { seatId: seat1Id, firstName: 'Ritesh', lastName: 'Shukla', age: 25, gender: 'M' },
                    { seatId: seat2Id, firstName: 'Aman', lastName: 'Kumar', age: 24, gender: 'M' }
                ]
            })
        });
        const bookingData = await createBooking.json();
        bookingId = bookingData.data.id;
        console.log('Create Booking Status:', createBooking.status, 'Booking ID:', bookingId, 'Total Cost:', bookingData.data.totalCost);

        // 10. Attempt Double Booking (Should fail)
        console.log('\nStep 10: Attempt Double Booking of Same Seats (Should Fail)');
        const doubleBooking = await fetch(`${baseUrl}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-access-token': passengerToken
            },
            body: JSON.stringify({
                flightId: flightId,
                passengers: [
                    { seatId: seat1Id, firstName: 'Neha', lastName: 'Sharma', age: 26, gender: 'F' }
                ]
            })
        });
        const doubleBookingData = await doubleBooking.json();
        console.log('Double Booking Status:', doubleBooking.status);
        console.log('Double Booking Error Message:', doubleBookingData.error.explanation);

        // 11. Pay for Booking
        console.log('\nStep 11: Process Payment for Booking');
        const processPayment = await fetch(`${baseUrl}/payments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-access-token': passengerToken
            },
            body: JSON.stringify({ bookingId: bookingId })
        });
        const paymentData = await processPayment.json();
        console.log('Payment Status:', processPayment.status, 'Transaction ID:', paymentData.data.transactionId);

        // 12. Check Admin Dashboard Stats
        console.log('\nStep 12: Check Admin Dashboard Stats');
        const adminStats = await fetch(`${baseUrl}/admin/dashboard`, {
            headers: { 'x-access-token': adminToken }
        });
        const statsData = await adminStats.json();
        console.log('Admin Dashboard Stats Response:', JSON.stringify(statsData.data, null, 2));

        // 13. Cancel Booking and Verify Refund
        console.log('\nStep 13: Cancel Booking');
        const cancelRes = await fetch(`${baseUrl}/bookings/${bookingId}/cancel`, {
            method: 'POST',
            headers: { 'x-access-token': passengerToken }
        });
        const cancelData = await cancelRes.json();
        console.log('Cancel Booking Status:', cancelRes.status, 'Refund Amount:', cancelData.data.refundAmount);

        // 14. Check Admin Dashboard Stats Again (Revenue should be back to 0)
        console.log('\nStep 14: Check Admin Stats Post-Cancellation');
        const adminStatsPost = await fetch(`${baseUrl}/admin/dashboard`, {
            headers: { 'x-access-token': adminToken }
        });
        const statsDataPost = await adminStatsPost.json();
        console.log('Admin Dashboard Stats Post-Cancellation:', JSON.stringify(statsDataPost.data, null, 2));

        console.log('\n==================================================');
        console.log('    CONGRATULATIONS! ALL TESTS COMPLETED 100%     ');
        console.log('==================================================');
    } catch (e) {
        console.error('Integration tests failed:', e);
    }
}

runIntegrationTests();
