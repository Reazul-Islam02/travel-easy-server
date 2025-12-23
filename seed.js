const mongoose = require('mongoose');
const Vehicle = require('./models/Vehicle');
require('dotenv').config();

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@anm.eik10ao.mongodb.net/?appName=ANM`;
console.log("Attempting to connect with URI:", uri.replace(process.env.DB_PASS, '****'));

const vehicles = [
    {
        vehicleName: "Tesla Model S",
        ownerName: "Elon Musk",
        userEmail: "elon@tesla.com",
        category: "Electric",
        pricePerDay: 150,
        location: "California",
        description: "The ultimate electric driving experience.",
        coverImage: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop",
        createdAt: new Date("2023-01-01")
    },
    {
        vehicleName: "Ford Mustang",
        ownerName: "Henry Ford",
        userEmail: "henry@ford.com",
        category: "Sports",
        pricePerDay: 120,
        location: "Michigan",
        description: "American muscle car with raw power.",
        coverImage: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?q=80&w=2070&auto=format&fit=crop",
        createdAt: new Date("2023-02-15")
    },
    {
        vehicleName: "Toyota Camry",
        ownerName: "Akio Toyoda",
        userEmail: "akio@toyota.com",
        category: "Sedan",
        pricePerDay: 60,
        location: "Tokyo",
        description: "Reliable and comfortable sedan for city driving.",
        coverImage: "https://i.ibb.co/kVvD7QKV/Toyota-Camry.jpg",
        createdAt: new Date("2023-03-10")
    },
    {
        vehicleName: "Jeep Wrangler",
        ownerName: "Jeep Lover",
        userEmail: "jeep@adventure.com",
        category: "SUV",
        pricePerDay: 100,
        location: "Colorado",
        description: "Off-road capability for your next adventure.",
        coverImage: "https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?q=80&w=2073&auto=format&fit=crop",
        createdAt: new Date("2023-04-05")
    },
    {
        vehicleName: "BMW X5",
        ownerName: "Hans Zimmer",
        userEmail: "hans@bmw.com",
        category: "Luxury",
        pricePerDay: 200,
        location: "Munich",
        description: "Luxury SUV with premium features.",
        coverImage: "https://images.unsplash.com/photo-1556189250-72ba95452e5d?q=80&w=2070&auto=format&fit=crop",
        createdAt: new Date("2023-05-20")
    },
    {
        vehicleName: "Honda Civic",
        ownerName: "Soichiro Honda",
        userEmail: "soichiro@honda.com",
        category: "Sedan",
        pricePerDay: 55,
        location: "Kyoto",
        description: "Fuel efficient and easy to drive.",
        coverImage: "https://images.unsplash.com/photo-1605559424843-9e4c2287f386?q=80&w=2069&auto=format&fit=crop",
        createdAt: new Date("2023-06-12")
    },
    {
        vehicleName: "Chevrolet Tahoe",
        ownerName: "Mary Barra",
        userEmail: "mary@gm.com",
        category: "SUV",
        pricePerDay: 140,
        location: "Detroit",
        description: "Spacious SUV for large families.",
        coverImage: "https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?q=80&w=2073&auto=format&fit=crop",
        createdAt: new Date("2023-07-08")
    },
    {
        vehicleName: "Porsche 911",
        ownerName: "Ferry Porsche",
        userEmail: "ferry@porsche.com",
        category: "Sports",
        pricePerDay: 300,
        location: "Stuttgart",
        description: "Iconic sports car performance.",
        coverImage: "https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=2070&auto=format&fit=crop",
        createdAt: new Date("2023-08-25")
    },
    {
        vehicleName: "Rivian R1T",
        ownerName: "RJ Scaringe",
        userEmail: "rj@rivian.com",
        category: "Electric",
        pricePerDay: 180,
        location: "Illinois",
        description: "The electric adventure truck.",
        coverImage: "https://images.unsplash.com/photo-1658866572571-0f7f023af0a9?q=80&w=2076&auto=format&fit=crop",
        createdAt: new Date("2023-09-14")
    },
    {
        vehicleName: "Mercedes S-Class",
        ownerName: "Karl Benz",
        userEmail: "karl@mercedes.com",
        category: "Luxury",
        pricePerDay: 250,
        location: "Berlin",
        description: "The pinnacle of luxury sedans.",
        coverImage: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2070&auto=format&fit=crop",
        createdAt: new Date("2023-10-30")
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(uri);
        console.log("Connected to MongoDB for seeding...");

        await Vehicle.deleteMany({}); // Clear existing data
        console.log("Cleared existing vehicles...");

        const moreVehicles = [
            {
                vehicleName: "Audi R8",
                ownerName: "Tony Stark",
                userEmail: "tony@stark.com",
                category: "Sports",
                pricePerDay: 400,
                location: "New York",
                description: "Supercar performance with everyday usability.",
                coverImage: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=2070&auto=format&fit=crop",
                createdAt: new Date("2023-11-15")
            },
            {
                vehicleName: "Land Rover Defender",
                ownerName: "Bear Grylls",
                userEmail: "bear@adventure.com",
                category: "SUV",
                pricePerDay: 220,
                location: "London",
                description: "The ultimate rugged 4x4.",
                coverImage: "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?q=80&w=2070&auto=format&fit=crop",
                createdAt: new Date("2023-12-05")
            }
        ];

        await Vehicle.insertMany([...vehicles, ...moreVehicles]);
        console.log("Database seeded successfully!");

    } catch (error) {
        console.error("Error seeding database:", JSON.stringify(error, null, 2));
    } finally {
        await mongoose.connection.close();
    }
};

seedDB();
