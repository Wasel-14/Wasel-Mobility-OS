/**
 * Twilio API Endpoints
 * 
 * Add these to your main server/index.tsx file after STRIPE ENDPOINTS
 */

// ==================== TWILIO SMS & VOICE INTEGRATION ====================

// Send phone verification OTP
app.post("/make-server-0b1f4071/twilio/send-otp", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const user = await getAuthenticatedUser(authHeader);
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    if (!twilio.isTwilioConfigured()) {
      return c.json({ error: 'SMS service not configured' }, 503);
    }

    const { phone_number } = await c.req.json();

    if (!twilio.validatePhoneNumber(phone_number)) {
      return c.json({ error: 'Invalid phone number format. Use international format: +971501234567' }, 400);
    }

    // Generate OTP
    const otpCode = twilio.generateOTP();

    // Store OTP in KV with 10-minute expiry
    const otpKey = `otp:${phone_number}`;
    await kv.set(otpKey, {
      code: otpCode,
      user_id: user.id,
      phone_number,
      created_at: new Date().toISOString(),
      expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 minutes
      attempts: 0,
    });

    // Send OTP via Twilio
    const result = await twilio.sendVerificationOTP(phone_number, otpCode);

    if (!result.success) {
      return c.json({ error: result.error || 'Failed to send OTP' }, 500);
    }

    console.log('OTP sent successfully to:', phone_number);
    return c.json({ 
      success: true, 
      message: 'Verification code sent to your phone',
      expires_in: 600, // seconds
    });
  } catch (error) {
    console.error('Error sending OTP:', error);
    return c.json({ error: 'Failed to send verification code' }, 500);
  }
});

// Verify phone OTP
app.post("/make-server-0b1f4071/twilio/verify-otp", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const user = await getAuthenticatedUser(authHeader);
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    const { phone_number, code } = await c.req.json();

    // Get stored OTP
    const otpKey = `otp:${phone_number}`;
    const otpData = await kv.get(otpKey);

    if (!otpData) {
      return c.json({ error: 'Verification code expired or not found' }, 400);
    }

    // Check expiry
    if (new Date(otpData.expires_at) < new Date()) {
      await kv.del(otpKey);
      return c.json({ error: 'Verification code expired' }, 400);
    }

    // Check attempts (max 5)
    if (otpData.attempts >= 5) {
      await kv.del(otpKey);
      return c.json({ error: 'Too many failed attempts. Request a new code.' }, 429);
    }

    // Verify code
    if (otpData.code !== code) {
      otpData.attempts += 1;
      await kv.set(otpKey, otpData);
      return c.json({ 
        error: 'Invalid verification code', 
        attempts_remaining: 5 - otpData.attempts 
      }, 400);
    }

    // Success! Update profile
    const profile = await kv.get(`profile:${user.id}`);
    if (profile) {
      profile.phone = phone_number;
      profile.phone_verified = true;
      profile.updated_at = new Date().toISOString();
      await kv.set(`profile:${user.id}`, profile);
    }

    // Delete OTP
    await kv.del(otpKey);

    console.log('Phone verified successfully:', phone_number);
    return c.json({ 
      success: true, 
      message: 'Phone number verified successfully' 
    });
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return c.json({ error: 'Failed to verify code' }, 500);
  }
});

// Send trip confirmation SMS
app.post("/make-server-0b1f4071/twilio/send-trip-confirmation", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const user = await getAuthenticatedUser(authHeader);
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    if (!twilio.isTwilioConfigured()) {
      return c.json({ error: 'SMS service not configured' }, 503);
    }

    const { trip_id, recipient_phone } = await c.req.json();

    // Get trip details
    const trip = await kv.get(trip_id);
    if (!trip) {
      return c.json({ error: 'Trip not found' }, 404);
    }

    // Get driver details
    const driverProfile = await kv.get(`profile:${trip.driver_id}`);
    if (!driverProfile) {
      return c.json({ error: 'Driver not found' }, 404);
    }

    // Send SMS
    const result = await twilio.sendTripConfirmationSMS(recipient_phone, {
      from: trip.from,
      to: trip.to,
      date: trip.departure_date,
      time: trip.departure_time,
      driverName: driverProfile.full_name,
    });

    if (!result.success) {
      return c.json({ error: result.error || 'Failed to send SMS' }, 500);
    }

    console.log('Trip confirmation SMS sent to:', recipient_phone);
    return c.json({ success: true, message: 'Confirmation SMS sent' });
  } catch (error) {
    console.error('Error sending trip confirmation:', error);
    return c.json({ error: 'Failed to send confirmation' }, 500);
  }
});

// Send booking request SMS to driver
app.post("/make-server-0b1f4071/twilio/send-booking-request", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const user = await getAuthenticatedUser(authHeader);
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    if (!twilio.isTwilioConfigured()) {
      return c.json({ error: 'SMS service not configured' }, 503);
    }

    const { booking_id } = await c.req.json();

    // Get booking details
    const booking = await kv.get(booking_id);
    if (!booking) {
      return c.json({ error: 'Booking not found' }, 404);
    }

    // Get trip details
    const trip = await kv.get(booking.trip_id);
    if (!trip) {
      return c.json({ error: 'Trip not found' }, 404);
    }

    // Get passenger details
    const passengerProfile = await kv.get(`profile:${booking.passenger_id}`);
    if (!passengerProfile) {
      return c.json({ error: 'Passenger not found' }, 404);
    }

    // Get driver phone
    const driverProfile = await kv.get(`profile:${trip.driver_id}`);
    if (!driverProfile || !driverProfile.phone) {
      return c.json({ error: 'Driver phone not found' }, 404);
    }

    // Send SMS
    const result = await twilio.sendBookingRequestSMS(driverProfile.phone, {
      passengerName: passengerProfile.full_name,
      seats: booking.seats_requested,
      from: trip.from,
      to: trip.to,
    });

    if (!result.success) {
      return c.json({ error: result.error || 'Failed to send SMS' }, 500);
    }

    console.log('Booking request SMS sent to driver:', driverProfile.phone);
    return c.json({ success: true, message: 'SMS sent to driver' });
  } catch (error) {
    console.error('Error sending booking request:', error);
    return c.json({ error: 'Failed to send request' }, 500);
  }
});

// Initiate voice call between driver and passenger
app.post("/make-server-0b1f4071/twilio/initiate-call", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const user = await getAuthenticatedUser(authHeader);
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    if (!twilio.isTwilioConfigured()) {
      return c.json({ error: 'Voice service not configured' }, 503);
    }

    const { trip_id, call_type } = await c.req.json(); // call_type: 'driver-to-passenger' or 'passenger-to-driver'

    // Get trip details
    const trip = await kv.get(trip_id);
    if (!trip) {
      return c.json({ error: 'Trip not found' }, 404);
    }

    // Get driver and passenger phones
    const driverProfile = await kv.get(`profile:${trip.driver_id}`);
    const booking = trip.bookings?.[0]; // Get first booking for now
    const passengerProfile = booking ? await kv.get(`profile:${booking.passenger_id}`) : null;

    if (!driverProfile?.phone || !passengerProfile?.phone) {
      return c.json({ error: 'Phone numbers not available' }, 404);
    }

    // Determine caller and recipient
    let callerPhone, recipientPhone;
    if (call_type === 'driver-to-passenger') {
      if (user.id !== trip.driver_id) {
        return c.json({ error: 'Unauthorized' }, 403);
      }
      callerPhone = driverProfile.phone;
      recipientPhone = passengerProfile.phone;
    } else {
      if (user.id !== booking.passenger_id) {
        return c.json({ error: 'Unauthorized' }, 403);
      }
      callerPhone = passengerProfile.phone;
      recipientPhone = driverProfile.phone;
    }

    // Initiate call
    const result = await twilio.initiateCall({
      from: callerPhone,
      to: recipientPhone,
    });

    if (!result.success) {
      return c.json({ error: result.error || 'Failed to initiate call' }, 500);
    }

    // Log call in database
    const callId = `call:${Date.now()}:${user.id}`;
    await kv.set(callId, {
      id: callId,
      twilio_call_id: result.callId,
      trip_id,
      caller_id: user.id,
      call_type,
      status: 'initiated',
      created_at: new Date().toISOString(),
    });

    console.log('Call initiated:', result.callId);
    return c.json({ 
      success: true, 
      call_id: result.callId,
      message: 'Call initiated'
    });
  } catch (error) {
    console.error('Error initiating call:', error);
    return c.json({ error: 'Failed to initiate call' }, 500);
  }
});

// Send emergency alert SMS
app.post("/make-server-0b1f4071/twilio/send-emergency-alert", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const user = await getAuthenticatedUser(authHeader);
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    if (!twilio.isTwilioConfigured()) {
      return c.json({ error: 'SMS service not configured' }, 503);
    }

    const { trip_id, location } = await c.req.json();

    // Get user profile
    const profile = await kv.get(`profile:${user.id}`);
    if (!profile) {
      return c.json({ error: 'Profile not found' }, 404);
    }

    // Get emergency contacts
    const emergencyContacts = await kv.getByPrefix(`emergency:${user.id}:`);

    if (emergencyContacts.length === 0) {
      return c.json({ error: 'No emergency contacts found' }, 404);
    }

    // Send SMS to all emergency contacts
    const results = [];
    for (const contact of emergencyContacts) {
      const result = await twilio.sendEmergencyAlertSMS(contact.phone, {
        userName: profile.full_name,
        location: location || 'Unknown',
        tripId: trip_id,
      });
      results.push({ contact: contact.name, success: result.success });
    }

    // Log emergency event
    const emergencyId = `emergency:${Date.now()}:${user.id}`;
    await kv.set(emergencyId, {
      id: emergencyId,
      user_id: user.id,
      trip_id,
      location,
      contacts_notified: results.length,
      created_at: new Date().toISOString(),
    });

    console.log('Emergency alerts sent:', results);
    return c.json({ 
      success: true, 
      message: `Emergency alerts sent to ${results.length} contacts`,
      results 
    });
  } catch (error) {
    console.error('Error sending emergency alerts:', error);
    return c.json({ error: 'Failed to send emergency alerts' }, 500);
  }
});

// Get Twilio account balance (for monitoring)
app.get("/make-server-0b1f4071/twilio/balance", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const user = await getAuthenticatedUser(authHeader);
    if (!user) return c.json({ error: 'Unauthorized' }, 401);

    // Only allow admins to check balance
    const profile = await kv.get(`profile:${user.id}`);
    if (!profile?.is_admin) {
      return c.json({ error: 'Admin access required' }, 403);
    }

    if (!twilio.isTwilioConfigured()) {
      return c.json({ error: 'Twilio not configured' }, 503);
    }

    const balance = await twilio.getAccountBalance();

    return c.json(balance);
  } catch (error) {\n    console.error('Error fetching Twilio balance:', error);
    return c.json({ error: 'Failed to fetch balance' }, 500);
  }
});
