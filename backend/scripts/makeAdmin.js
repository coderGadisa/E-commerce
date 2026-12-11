/**
 * Promote a user to the "admin" role by email.
 * Uses the raw MongoDB driver to bypass Mongoose schema validation.
 *
 * Usage:
 *   node scripts/makeAdmin.js your@email.com
 */
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env") });

const email = process.argv[2];
if (!email) {
  console.error("Usage: node scripts/makeAdmin.js your@email.com");
  process.exit(1);
}

await mongoose.connect(process.env.MONGO_URI);

const col = mongoose.connection.db.collection("users");
const user = await col.findOne({ email: email.toLowerCase() });

if (!user) {
  console.error(`❌  No user found with email: ${email}`);
  await mongoose.disconnect();
  process.exit(1);
}

if (user.role === "admin" || user.role === "owner") {
  console.log(`ℹ️   ${user.email} already has role "${user.role}". No change needed.`);
  await mongoose.disconnect();
  process.exit(0);
}

await col.updateOne(
  { _id: user._id },
  { $set: { role: "admin", isAdmin: true } }
);

const displayName = user.fullName || user.name || user.email;
console.log(`✅  ${displayName} (${user.email}) is now an Admin.`);

await mongoose.disconnect();
