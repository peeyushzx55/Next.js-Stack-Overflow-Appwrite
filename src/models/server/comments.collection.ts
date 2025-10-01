import { IndexType, Permission } from "node-appwrite";

import { db, commentsCollection } from "../constants";
import { tablesDB } from "./config";

export default async function createCommentsCollection() {
  //create table

  await tablesDB.createTable({
    databaseId: db,
    tableId: commentsCollection,
    name: commentsCollection,
    permissions: [
      Permission.read("any"),
      Permission.create("users"),
      Permission.read("users"),
      Permission.update("users"),
      Permission.delete("users"),
    ],
  });

  console.log("Comments table created...");

  //create columns

  await Promise.all([
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: commentsCollection,
      key: "content",
      size: 10000,
      required: true,
    }),
    tablesDB.createEnumColumn({
      databaseId: db,
      tableId: commentsCollection,
      key: "type",
      elements: ["answer", "question"],
      required: true,
    }),
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: commentsCollection,
      key: "typeId",
      size: 100,
      required: true,
    }),
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: commentsCollection,
      key: "authorId",
      size: 100,
      required: true,
    }),
  ]);

  console.log("Comment columns created...");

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
