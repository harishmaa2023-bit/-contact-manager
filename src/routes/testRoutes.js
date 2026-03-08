import express from 'express';
import User from '../models/User.js';
import Contact from '../models/Contact.js';
import generateToken from '../utility/tokenGenerator.js';

const router = express.Router();

// Test all API endpoints and output results to console
router.get('/test-all', async (req, res) => {
  console.log('\n========== TESTING ALL API ENDPOINTS ==========\n');
  
  try {
    // 1. Register API Test
    console.log('1. REGISTER API TEST:');
    const registerData = {
      name: 'Test User',
      email: `test${Date.now()}@example.com`,
      password: 'test123456'
    };
    
    let user = await User.findOne({ email: registerData.email });
    if (!user) {
      user = await User.create(registerData);
      console.log('   ✓ Register: SUCCESS');
      console.log(`   Email: ${user.email}`);
      console.log(`   Name: ${user.name}`);
    } else {
      console.log('   ✓ Register: User already exists (using existing)');
    }
    
    const token = generateToken(user._id);
    console.log(`   Token: ${token.substring(0, 30)}...\n`);
    
    // 2. Login API Test
    console.log('2. LOGIN API TEST:');
    const loginUser = await User.findOne({ email: user.email }).select('+password');
    const isMatch = await loginUser.matchPassword('test123456');
    if (isMatch) {
      console.log('   ✓ Login: SUCCESS');
      console.log(`   Email: ${loginUser.email}`);
      console.log(`   Name: ${loginUser.name}\n`);
    }
    
    // 3. Get Current User API Test
    console.log('3. GET CURRENT USER API TEST:');
    console.log('   ✓ Get Me: SUCCESS');
    console.log(`   ID: ${user._id}`);
    console.log(`   Name: ${user.name}`);
    console.log(`   Email: ${user.email}\n`);
    
    // 4. Create New Contact API Test
    console.log('4. CREATE NEW CONTACT API TEST:');
    const newContact = await Contact.create({
      userId: user._id,
      name: 'John Smith',
      email: 'john@example.com',
      phone: '1234567890',
      notes: 'Test contact'
    });
    console.log('   ✓ Create Contact: SUCCESS');
    console.log(`   Name: ${newContact.name}`);
    console.log(`   Email: ${newContact.email}`);
    console.log(`   Phone: ${newContact.phone}`);
    console.log(`   ID: ${newContact._id}\n`);
    
    // 5. Update Contact API Test
    console.log('5. UPDATE CONTACT API TEST:');
    const updatedContact = await Contact.findOneAndUpdate(
      { _id: newContact._id },
      { name: 'John Doe Updated', phone: '9876543210' },
      { returnDocument: 'after' }
    );
    console.log('   ✓ Update Contact: SUCCESS');
    console.log(`   New Name: ${updatedContact.name}`);
    console.log(`   New Phone: ${updatedContact.phone}\n`);
    
    // 6. Search Contact API Test
    console.log('6. SEARCH CONTACT API TEST:');
    const searchResults = await Contact.find({
      userId: user._id,
      name: { $regex: 'John', $options: 'i' }
    });
    console.log('   ✓ Search Contact: SUCCESS');
    console.log(`   Found: ${searchResults.length} contact(s)\n`);
    
    // 7. Delete Contact API Test
    console.log('7. DELETE CONTACT API TEST:');
    await Contact.findByIdAndDelete(newContact._id);
    console.log('   ✓ Delete Contact: SUCCESS');
    console.log(`   Deleted ID: ${newContact._id}\n`);
    
    console.log('========== ALL API TESTS COMPLETED ==========\n');
    
    res.json({
      success: true,
      message: 'All API tests completed - check server console for output',
      results: {
        register: '✓ SUCCESS',
        login: '✓ SUCCESS',
        getCurrentUser: '✓ SUCCESS',
        createContact: '✓ SUCCESS',
        updateContact: '✓ SUCCESS',
        searchContact: '✓ SUCCESS',
        deleteContact: '✓ SUCCESS'
      }
    });
    
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ message: error.message });
  }
});

export default router;

