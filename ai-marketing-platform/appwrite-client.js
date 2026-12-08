/**
 * Numo — Appwrite browser client
 *
 * This file uses only the public project endpoint and ID.
 * Never place an Appwrite API key or AI/social provider secret in browser code.
 */
(function () {
  "use strict";

  const config = window.NUMO_APPWRITE_CONFIG || {};
  const endpoint = config.endpoint || "";
  const projectId = config.projectId || "";
  const sdk = window.Appwrite;
  const configured = Boolean(
    sdk && endpoint === "https://fra.cloud.appwrite.io/v1" &&
    projectId === "6b1811870013d0402ec6"
  );

  if (!sdk) {
    console.warn("[Numo] Appwrite Web SDK is not loaded.");
    return;
  }

  const client = new sdk.Client();
  if (configured) client.setEndpoint(endpoint).setProject(projectId);

  const account = configured ? new sdk.Account(client) : null;

  window.NumoBackend = {
    provider: "appwrite",
    configured,
    client,
    account,
    tables: configured ? new sdk.TablesDB(client) : null,
    storage: configured ? new sdk.Storage(client) : null,
    ID: sdk.ID,
    Query: sdk.Query,

    async currentUser() {
      if (!configured) return null;
      try {
        return await account.get();
      } catch (error) {
        if (error && (error.code === 401 || error.code === 404)) return null;
        throw error;
      }
    },

    async register({ name, email, password }) {
      if (!configured) throw new Error("Appwrite is not configured.");
      await account.create({
        userId: sdk.ID.unique(),
        email: String(email).trim(),
        password,
        name: String(name).trim()
      });
      await account.createEmailPasswordSession({
        email: String(email).trim(),
        password
      });
      return await account.get();
    },

    async login({ email, password }) {
      if (!configured) throw new Error("Appwrite is not configured.");
      await account.createEmailPasswordSession({
        email: String(email).trim(),
        password
      });
      return await account.get();
    },

    async logout() {
      if (!configured) return;
      await account.deleteSession({ sessionId: "current" });
    }
  };

  if (!configured) {
    console.warn("[Numo] Appwrite project configuration is missing or does not match this Numo project.");
  }
})();
