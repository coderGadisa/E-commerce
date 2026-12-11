/**
 * Reset a user's password directly in the database.
 * Uses the raw MongoDB driver to bypass Mongoose schema validation,
 * which is needed when the stored document was created by an older schema.
 *
 * Usage:
 *   node scripts/resetPassword.js your@email.com newpassword123
 *
 * Safe: only updates the password field. No other data is touched.
 */
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env") });

const email = process.argv[2];
const newPassword = process.argv[3];

if (!email || !newPassword) {
  console.error("Usage: node scripts/resetPassword.js your@email.com newpassword123");
  process.exit(1);
}

if (newPassword.length < 6) {
  console.error("❌  Password must be at least 6 characters.");
  process.exit(1);
}

await mongoose.connect(process.env.MONGO_URI);

const col = mongoose.connection.db.collection("users");

// Find using raw driver — bypasses schema validation entirely
const user = await col.findOne({ email: email.toLowerCase() });

if (!user) {
  console.error(`❌  No user found with email: ${email}`);
  console.log("    Tip: Check the email spelling or run diagnose.js to list all users.");
  await mongoose.disconnect();
  process.exit(1);
}

// Hash the new password — same salt rounds as authController
const salt = await bcrypt.genSalt(10);
const hashedPass = await bcrypt.hash(newPassword, salt);

// Update ONLY the password field — raw driver, no schema validation
await col.updateOne(
  { _id: user._id },
  { $set: { password: hashedPass } }
);

const displayName = user.fullName || user.name || user.email;
console.log(`✅  Password reset for: ${displayName} (${user.email})`);
console.log(`    Role   : ${user.role || "customer"}`);
console.log(`    isAdmin: ${user.isAdmin || false}`);
console.log(`\n    You can now log in with the new password.`);

await mongoose.disconnect();
