import { DB } from '../../DB/connectionDB.js';

export const createLogCollection = async () => {
    const existing = await DB.listCollections({ name: "log" }).toArray();
    if (existing.length > 0) {
        console.log('Collection "log" already exists, skipping creation.');
        return { ok: 1, skipped: true };
    }

    await DB.createCollection("log", {
        capped: true,
        size: 1024
    });

    console.log('Collection "log" created as capped collection.');
    return { ok: 1 };
};

export const insertOneLog = async (LogData) => {
    const result = await DB.collection("logs").insertOne(LogData);
    return result;
}
