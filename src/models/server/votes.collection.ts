import { IndexType, Permission } from "node-appwrite";

import { db, votesCollection } from "../constants";
import { tablesDB } from "./config";

export default async function createVotesCollection() {
  //create table

  await tablesDB.createTable({
    databaseId: db,
    tableId: votesCollection,
    name: votesCollection,
    permissions: [
      Permission.read("any"),
      Permission.create("users"),
      Permission.read("users"),
      Permission.update("users"),
      Permission.delete("users"),
    ],
  });

  console.log("Votes table created...");

  //create columns

  await Promise.all([
    tablesDB.createEnumColumn({
      databaseId: db,
      tableId: votesCollection,
      key: "type",
      elements: ["question", "answer"],
      required: true,
    }),
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: votesCollection,
      key: "typeId",
      size: 100,
      required: true,
    }),
    tablesDB.createEnumColumn({
      databaseId: db,
      tableId: votesCollection,
      key: "voteStatus",
      elements: ["upvoted", "downvoted"],
      required: true,
    }),
    tablesDB.createStringColumn({
      databaseId: db,
      tableId: votesCollection,
      key: "votedById",
      size: 100,
      required: true,
    }),
  ]);

  console.log("Votes columns created...");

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
