import mongoose from "mongoose";
import fs from "fs";
import path from "path";

const envPath = path.resolve(process.cwd(), ".env.local");
let mongoUri = process.env.MONGODB_URI || "";

if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (trimmed.startsWith("MONGODB_URI=")) {
      mongoUri = trimmed.replace("MONGODB_URI=", "").replace(/^["']|["']$/g, "").trim();
      break;
    }
  }
}

if (!mongoUri) {
  console.error("Error: MONGODB_URI environment variable is required.");
  process.exit(1);
}

const STATUS_MAP = {
  Pending: "Logged in",
  "Under Review": "In Process",
  "In Progress": "In Process",
  Approved: "Sanctioned",
  Completed: "Closed",
  "On Hold": "Deffered",
};

async function migrate() {
  await mongoose.connect(mongoUri);
  console.log("Connected to MongoDB for legacy status migration.");

  const loansCol = mongoose.connection.db.collection("loanapplications");
  let totalUpdated = 0;

  for (const [legacyStatus, targetStatus] of Object.entries(STATUS_MAP)) {
    const res = await loansCol.updateMany(
      { status: legacyStatus },
      { $set: { status: targetStatus, updatedAt: new Date() } }
    );
    if (res.modifiedCount > 0) {
      console.log(`Migrated ${res.modifiedCount} loan(s) from '${legacyStatus}' -> '${targetStatus}'`);
      totalUpdated += res.modifiedCount;
    }

    const histFrom = await loansCol.updateMany(
      { "statusHistory.fromStatus": legacyStatus },
      { $set: { "statusHistory.$[elem].fromStatus": targetStatus } },
      { arrayFilters: [{ "elem.fromStatus": legacyStatus }] }
    );
    const histTo = await loansCol.updateMany(
      { "statusHistory.toStatus": legacyStatus },
      { $set: { "statusHistory.$[elem].toStatus": targetStatus } },
      { arrayFilters: [{ "elem.toStatus": legacyStatus }] }
    );
    if (histFrom.modifiedCount > 0 || histTo.modifiedCount > 0) {
      console.log(
        `Migrated statusHistory entries for '${legacyStatus}' -> '${targetStatus}' (from: ${histFrom.modifiedCount}, to: ${histTo.modifiedCount})`
      );
    }
  }

  console.log(`Legacy status migration complete. Total loan statuses updated: ${totalUpdated}`);
  await mongoose.disconnect();
}

migrate().catch((err) => {
  console.error("Migration error:", err);
  process.exit(1);
});
