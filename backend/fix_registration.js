/**
 * fix_registration.js
 * Run with:  node fix_registration.js
 *
 * What it does:
 *  1. Deletes users that have null / missing / empty username (they block the unique index)
 *  2. Lists remaining users so you can spot duplicates
 *  3. Reports on any duplicate usernames or emails still present
 */

import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const MONGO_URI =
    process.env.MONGO_URI || "mongodb://127.0.0.1:27017/jobportal";

async function fix() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("✅ Connected to MongoDB:", MONGO_URI);

        const db = mongoose.connection.db;
        const col = db.collection("users");

        // ── Step 1: Delete users with null/missing/empty username ──────────
        const badUsernames = await col.deleteMany({
            $or: [
                { username: null },
                { username: { $exists: false } },
                { username: "" },
            ],
        });
        console.log(
            `🗑️  Deleted ${badUsernames.deletedCount} users with invalid (null/empty) usernames`
        );

        // ── Step 2: List current indexes on the users collection ───────────
        const indexes = await col.indexes();
        console.log("\n📋 Current indexes on 'users' collection:");
        indexes.forEach((idx) =>
            console.log(" ", JSON.stringify(idx.key), "→ unique:", !!idx.unique)
        );

        // ── Step 3: Report duplicate usernames ─────────────────────────────
        const dupUsernames = await col
            .aggregate([
                { $group: { _id: "$username", count: { $sum: 1 } } },
                { $match: { count: { $gt: 1 } } },
            ])
            .toArray();

        if (dupUsernames.length > 0) {
            console.log("\n⚠️  Duplicate usernames found:", dupUsernames);
        } else {
            console.log("\n✅ No duplicate usernames.");
        }

        // ── Step 4: Report duplicate emails ────────────────────────────────
        const dupEmails = await col
            .aggregate([
                { $group: { _id: "$email", count: { $sum: 1 } } },
                { $match: { count: { $gt: 1 } } },
            ])
            .toArray();

        if (dupEmails.length > 0) {
            console.log("⚠️  Duplicate emails found:", dupEmails);
        } else {
            console.log("✅ No duplicate emails.");
        }

        // ── Step 5: Show all remaining users (username + email + role) ─────
        const users = await col
            .find({}, { projection: { _id: 1, name: 1, username: 1, email: 1, role: 1 } })
            .toArray();

        console.log(`\n👥 Remaining users (${users.length} total):`);
        users.forEach((u) =>
            console.log(
                `  [${u.role || "user"}] ${u.name} | username: "${u.username}" | email: ${u.email}`
            )
        );

        console.log("\n🎉 Fix complete! You can now restart the server and register.\n");
    } catch (err) {
        console.error("❌ Error:", err.message);
    } finally {
        await mongoose.disconnect();
    }
}

fix();
