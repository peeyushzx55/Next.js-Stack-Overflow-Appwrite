import { Permission } from "node-appwrite";

import { questionAttachmentCollection } from "../constants";
import { storage } from "./config";

export default async function getOrCreateStorage() {
  try {
    await storage.getBucket({ bucketId: questionAttachmentCollection });
    console.log("Storage Connected...");
  } catch (error) {
    try {
      await storage.createBucket({
        bucketId: questionAttachmentCollection,
        name: questionAttachmentCollection,
        permissions: [
          Permission.read("any"),
          Permission.create("users"),
          Permission.read("users"),
          Permission.update("users"),
          Permission.delete("users"),
        ],
        fileSecurity: false,
        enabled: undefined,
        maximumFileSize: undefined,
        allowedFileExtensions: ["jpg", "png", "gif", "jpeg", "webp", "heic"],
      });

      console.log("Storage Created...");
      console.log("Storage Connected...");
    } catch (error) {
      console.log("Error creating storage: ", error);
    }
  }
}
