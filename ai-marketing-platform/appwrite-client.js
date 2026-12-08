/**
 * Numo — Appwrite browser client
 *
 * Fill the two public identifiers after creating the dedicated Numo project.
 * These values are public project configuration, NOT API keys.
 * Never place an Appwrite API key or AI provider secret in browser code.
 */
(function () {
  "use strict";

  const config = window.NUMO_APPWRITE_CONFIG || {};
  const endpoint = config.endpoint || "";
  const projectId = config.projectId || "";

  const sdk = window.Appwrite;
  const configured = Boolean(sdk && endpoint && projectId &&
    !endpoint.includes("YOUR_REGION") &&
    !projectId.includes("YOUR_PROJECT_ID"));

  if (!sdk) {
    console.warn("[Numo] Appwrite Web SDK is not loaded.");
    return;
  }

  const client = new sdk.Client();
  if (configured) {
    client.setEndpoint(endpoint).setProject(projectId);
  }

  window.NumoBackend = {
    provider: "appwrite",
    configured,
    client,
    account: configured ? new sdk.Account(client) : null,
    tables: configured ? new sdk.TablesDB(client) : null,
    storage: configured ? new sdk.Storage(client) : null,
    ID: sdk.ID,
    Query: sdk.Query,
    async currentUser() {
      if (!configured) return null;
      try { return await this.account.get(); }
      catch (error) {
        if (error && error.code === 401) return null;
        throw error;
      }
    }
  };

  if (!configured) {
    console.info("[Numo] Appwrite scaffold ready; add the dedicated project endpoint and ID to appwrite-config.js.");
  }
})();