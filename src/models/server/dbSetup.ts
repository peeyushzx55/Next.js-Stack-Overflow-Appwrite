import { db } from "../constants";
import createAnswersCollection from "./answers.collection";
import createCommentsCollection from "./comments.collection";
import { tablesDB } from "./config";
import createQuestionsCollection from "./questions.collection";
import createVotesCollection from "./votes.collection";

export default async function getOrCreateDB() {
  try {
    await tablesDB.get({
      databaseId: db,
    });
    console.log("Database connected...");
  } catch (error) {
    try {
      await tablesDB.create({
        databaseId: db,
        name: db,
      });
      console.log("Database created...");
      await Promise.all([
        createQuestionsCollection(),
        createAnswersCollection(),
        createCommentsCollection(),
        createVotesCollection(),
      ]);
      console.log("Database connected successfully...");
    } catch (error) {
      console.log("Error creating tables DB", error);
    }
  }
  return tablesDB;
}
