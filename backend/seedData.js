import mongoose from "mongoose";
import bcrypt from "bcrypt";
import 'dotenv/config'
import doctorModel from "./models/doctorModel.js";
import userModel from "./models/userModel.js";

const seedDatabase = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/appointy`);
        console.log("Database Connected");

        // Clear existing data
        await doctorModel.deleteMany({});
        await userModel.deleteMany({});
        console.log("Cleared existing data");

        // Hash passwords
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("password123", salt);

        // Sample Doctors
        const doctorsData = [
            {
                name: "Dr. Sarah Johnson",
                email: "dr.sarah@hospital.com",
                password: hashedPassword,
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
                speciality: "General physician",
                degree: "MBBS, MD",
                experience: "10",
                about: "Experienced general physician with 10 years of practice",
                available: true,
                fees: 500,
                address: { line1: "123 Medical Center", line2: "Downtown", city: "New York" },
                date: Date.now()
            },
            {
                name: "Dr. Emma Davis",
                email: "dr.emma@hospital.com",
                password: hashedPassword,
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
                speciality: "Gynecologist",
                degree: "MBBS, DGO",
                experience: "8",
                about: "Specialized gynecologist with expertise in women's health",
                available: true,
                fees: 600,
                address: { line1: "456 Health Plaza", line2: "Midtown", city: "New York" },
                date: Date.now()
            },
            {
                name: "Dr. Michael Chen",
                email: "dr.michael@hospital.com",
                password: hashedPassword,
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
                speciality: "Dermatologist",
                degree: "MBBS, MD Dermatology",
                experience: "12",
                about: "Expert dermatologist specializing in skin care and treatment",
                available: true,
                fees: 550,
                address: { line1: "789 Wellness Clinic", line2: "Uptown", city: "New York" },
                date: Date.now()
            },
            {
                name: "Dr. Lisa Anderson",
                email: "dr.lisa@hospital.com",
                password: hashedPassword,
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
                speciality: "Pediatricians",
                degree: "MBBS, DCH",
                experience: "7",
                about: "Caring pediatrician dedicated to children's health",
                available: true,
                fees: 450,
                address: { line1: "321 Child Care Center", line2: "Suburbs", city: "New York" },
                date: Date.now()
            },
            {
                name: "Dr. Robert Wilson",
                email: "dr.robert@hospital.com",
                password: hashedPassword,
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert",
                speciality: "Neurologist",
                degree: "MBBS, MD Neurology",
                experience: "15",
                about: "Experienced neurologist with advanced treatment expertise",
                available: true,
                fees: 700,
                address: { line1: "654 Brain Health Institute", line2: "Medical District", city: "New York" },
                date: Date.now()
            },
            {
                name: "Dr. Patricia Moore",
                email: "dr.patricia@hospital.com",
                password: hashedPassword,
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Patricia",
                speciality: "Gastroenterologist",
                degree: "MBBS, MD Gastroenterology",
                experience: "9",
                about: "Specialist in digestive system diseases and treatment",
                available: true,
                fees: 650,
                address: { line1: "987 Digestive Health Clinic", line2: "Healthcare Hub", city: "New York" },
                date: Date.now()
            }
        ];

        // Sample Users (Patients)
        const usersData = [
            {
                name: "John Smith",
                email: "john.smith@email.com",
                password: hashedPassword,
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
                phone: "9876543210",
                gender: "Male",
                dob: "1990-05-15",
                address: { line1: "100 Main St", line2: "Apt 101" }
            },
            {
                name: "Emily Brown",
                email: "emily.brown@email.com",
                password: hashedPassword,
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
                phone: "9876543211",
                gender: "Female",
                dob: "1992-03-22",
                address: { line1: "200 Oak Ave", line2: "Suite 5" }
            }
        ];

        // Insert data
        const insertedDoctors = await doctorModel.insertMany(doctorsData);
        const insertedUsers = await userModel.insertMany(usersData);

        console.log(`✅ Added ${insertedDoctors.length} doctors`);
        console.log(`✅ Added ${insertedUsers.length} patients`);
        console.log("\n📋 Sample Data Added Successfully!");
        console.log("\n🔐 Login Credentials:");
        console.log("  Patients:");
        usersData.forEach(user => {
            console.log(`    Email: ${user.email}, Password: password123`);
        });
        console.log("  Doctors:");
        doctorsData.forEach(doc => {
            console.log(`    Email: ${doc.email}, Password: password123`);
        });

        mongoose.connection.close();
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedDatabase();
