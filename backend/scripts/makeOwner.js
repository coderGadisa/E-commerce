/**
 * Promote a user to the "owner" role by email.
 * Uses the raw MongoDB driver to bypass Mongoose schema validation,
 * which is needed when the stored document was created by an older schema.
 *
 * Usage:
 *   node scripts/makeOwner.js your@email.com
 *
 * Safe: only updates role and isAdmin fields. No other data is touched.
 */
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env") });

const email = process.argv[2];
if (!email) {
  console.error("Usage: node scripts/makeOwner.js your@email.com");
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

if (user.role === "owner") {
  console.log(`ℹ️   ${user.email} is already an owner. No change needed.`);
  await mongoose.disconnect();
  process.exit(0);
}

// Update ONLY role and isAdmin — raw driver, no schema validation
await col.updateOne(
  { _id: user._id },
  { $set: { role: "owner", isAdmin: true } }
);

const displayName = user.fullName || user.name || user.email;
console.log(`✅  ${displayName} (${user.email}) is now an Owner.`);
console.log(`    Previous role: ${user.role || "customer"}`);
console.log(`\n    Log out and log back in for the role to take effect.`);

await mongoose.disconnect();
