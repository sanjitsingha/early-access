import { Client, Databases, ID } from "appwrite";

const client = new Client();

client
  .setEndpoint("https://cloud.appwrite.io/v1") // your endpoint
  .setProject("693849cd0038923894fb");

export const databases = new Databases(client);
export { ID };