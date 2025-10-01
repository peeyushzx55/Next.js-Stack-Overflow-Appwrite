import env from "@/env";

import { Client, Avatars, Storage, Users, TablesDB } from "node-appwrite";

let client = new Client()
  .setEndpoint(env.appwrite.endpoint)
  .setProject(env.appwrite.projectId)
  .setKey(env.appwrite.apiKey);

const users = new Users(client);
const avatars = new Avatars(client);
const storage = new Storage(client);
const tablesDB = new TablesDB(client);

export { client, users, avatars, storage, tablesDB };
