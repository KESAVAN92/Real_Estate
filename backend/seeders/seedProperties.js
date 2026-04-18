const mongoose = require('mongoose');
const Property = require('../models/Property');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected for property seeding...');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

const seedProperties = async () => {
  try {
    // Clear existing properties
    const Property = require('../models/Property');
    const Land = require('../models/Land');
    const House = require('../models/House');
    const Rental = require('../models/Rental');

    await Property.deleteMany({});
    await Land.deleteMany({});
    await House.deleteMany({});
    await Rental.deleteMany({});

    // Get user IDs
    const User = require('../models/User');
    const rajesh = await User.findOne({ email: 'rajesh.agent@gmail.com' });
    const priya = await User.findOne({ email: 'priya.agent@gmail.com' });
    const arjun = await User.findOne({ email: 'arjun.user@gmail.com' });

    if (!rajesh || !priya || !arjun) {
      console.error('Required users not found. Please run user seeder first.');
      return;
    }

    // Create house property
    const houseData = {
      type: 'house',
      title: 'Beautiful 3BHK House in Chennai',
      description: 'A spacious 3BHK house with modern amenities located in the heart of Chennai. Perfect for families.',
      surveyNumber: '123/ABC',
      location: {
        district: 'Chennai',
        taluk: 'T. Nagar',
        area: 'T. Nagar',
        address: '123 Anna Salai, T. Nagar, Chennai',
        pincode: '600017',
        coordinates: {
          latitude: 13.0827,
          longitude: 80.2707
        }
      },
      squareFeet: 1500,
      price: 8500000,
      ownerDetails: {
        name: 'Rajesh Kumar',
        phone: '+919876543211',
        email: 'rajesh.agent@gmail.com'
      },
      features: {
        bedrooms: 3,
        bathrooms: 2,
        parking: true,
        furnished: 'semi-furnished'
      },
      images: [],
      geoTagPhoto: {
        base64: 'data:image/jpeg;base64,dummy', // dummy geo tag photo
        mimeType: 'image/jpeg',
        uploadedAt: new Date()
      },
      specifications: {
        gateDirection: 'east'
      },
      uploadedBy: rajesh._id,
      status: 'approved'
    };

    const house = new House(houseData);
    await house.save();

    // Create land property
    const landData = {
      type: 'land',
      title: 'Prime Agricultural Land in Coimbatore',
      description: 'Fertile agricultural land perfect for farming. Located in a developing area with good connectivity.',
      surveyNumber: '456/DEF',
      location: {
        district: 'Coimbatore',
        taluk: 'Coimbatore North',
        area: 'Saravanampatti',
        address: '456 Agricultural Road, Saravanampatti, Coimbatore',
        pincode: '641035',
        coordinates: {
          latitude: 11.0168,
          longitude: 76.9558
        }
      },
      squareFeet: 5000,
      price: 2000000 * (5000 / 43560), // pricePerAcre * (squareFeet / 43560)
      pricePerAcre: 2000000,
      facilities: {
        waterNearby: true,
        electricity: true,
        nearbyBuildings: false
      },
      ownerDetails: {
        name: 'Priya Sharma',
        phone: '+919876543212',
        email: 'priya.agent@gmail.com'
      },
      images: [],
      uploadedBy: priya._id,
      status: 'approved'
    };

    const land = new Land(landData);
    await land.save();

    // Create rental property
    const rentalData = {
      type: 'rental',
      title: 'Cozy 2BHK Apartment for Rent',
      description: 'Modern 2BHK apartment with all amenities. Perfect for working professionals.',
      surveyNumber: '789/GHI',
      location: {
        district: 'Madurai',
        taluk: 'Madurai North',
        area: 'Anna Nagar',
        address: '789 Rental Street, Anna Nagar, Madurai',
        pincode: '625020',
        coordinates: {
          latitude: 9.9252,
          longitude: 78.1198
        }
      },
      squareFeet: 1000,
      monthlyPayment: {
        amount: 15000,
        currency: 'INR'
      },
      advancePayment: {
        amount: 30000,
        refundable: true,
        returnRules: 'Refundable after lease period'
      },
      agreement: {
        base64: 'data:application/pdf;base64,dummy', // dummy agreement
        mimeType: 'application/pdf',
        uploadedAt: new Date()
      },
      ownerDetails: {
        name: 'Arjun Patel',
        phone: '+919876543213',
        email: 'arjun.user@gmail.com'
      },
      features: {
        bedrooms: 2,
        bathrooms: 2,
        parking: true,
        furnished: 'fully-furnished'
      },
      images: [],
      uploadedBy: arjun._id,
      status: 'approved'
    };

    const rental = new Rental(rentalData);
    await rental.save();

    console.log('3 properties created successfully');
    return [house, land, rental];
  } catch (error) {
    console.error('Error seeding properties:', error);
  }
};

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting property seeding...');
    await seedProperties();
    console.log('✅ Property seeding completed');
  } catch (error) {
    console.error('❌ Property seeding failed:', error);
  } finally {
    mongoose.connection.close();
  }
};

// Run if called directly
if (require.main === module) {
  connectDB().then(() => {
    seedDatabase();
  });
}

module.exports = { seedProperties };