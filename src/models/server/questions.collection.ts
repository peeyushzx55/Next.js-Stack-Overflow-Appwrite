import { IndexType, Permission } from "node-appwrite";

import { db, questionsCollection } from "../constants";
import { tablesDB } from "./config";

export default async function createQuestionsCollection() {
  //create table

  await tablesDB.createTable({
    databaseId: db,
    tableId: questionsCollection,
    name: questionsCollection,
    permissions: [
      Permission.read("any"),
      Permission.create("users"),
      Permission.read("users"),
      Permission.update("users"),
      Permission.delete("users"),
    ],
  });

  console.log("Questions table created...");

  //create columns

  await Promise.all([
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: questionsCollection,
      key: "title",
      size: 100,
      required: true,
    }),
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: questionsCollection,
      key: "content",
      size: 10000,
      required: true,
    }),
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: questionsCollection,
      key: "authorId",
      size: 100,
      required: true,
    }),
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: questionsCollection,
      key: "tags",
      size: 100,
      required: true,
      xdefault: undefined,
      array: true,
    }),
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: questionsCollection,
      key: "attachmentId",
      size: 100,
      required: false,
    }),
  ]);

  console.log("Questions columns created...");

  //create indexes

  /* await Promise.all([
    tablesDB.createIndex({
      databaseId: db,
      tableId: questionsCollection,
      key: "title",
      type: IndexType.Fulltext,
      columns: ["title"],
      orders: ["asc"],
    }),
    tablesDB.createIndex({
      databaseId: db,
      tableId: questionsCollection,
      key: "content",
      type: IndexType.Fulltext,
      columns: ["content"],
      orders: ["asc"],
    }),
  ]); */
}
