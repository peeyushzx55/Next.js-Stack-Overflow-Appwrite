import { IndexType, Permission } from "node-appwrite";

import { db, answersCollection } from "../constants";
import { tablesDB } from "./config";

export default async function createAnswersCollection() {
  //create table

  await tablesDB.createTable({
    databaseId: db,
    tableId: answersCollection,
    name: answersCollection,
    permissions: [
      Permission.read("any"),
      Permission.create("users"),
      Permission.read("users"),
      Permission.update("users"),
      Permission.delete("users"),
    ],
  });

  console.log("Answers table created...");

  //create columns

  await Promise.all([
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: answersCollection,
      key: "content",
      size: 10000,
      required: true,
    }),
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: answersCollection,
      key: "questionId",
      size: 100,
      required: true,
    }),
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: answersCollection,
      key: "authorId",
      size: 100,
      required: true,
    }),
  ]);

  console.log("Answer columns created...");

  //create indexes

  /* await Promise.all([
    tablesDB.createIndex({
      databaseId: db,
      tableId: answersCollection,
      key: "title",
      type: IndexType.Fulltext,
      columns: ["title"],
      orders: ["asc"],
    }),
    tablesDB.createIndex({
      databaseId: db,
      tableId: answersCollection,
      key: "content",
      type: IndexType.Fulltext,
      columns: ["content"],
      orders: ["asc"],
    }),
  ]); */
}
