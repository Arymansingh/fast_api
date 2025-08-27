import React, { useState } from "react";
import { TextInput, TextAreaInput, Button } from "./CommonUi";

export default function ApiRequest({ config }) {
  const [apiType, setApiType] = useState("list");
  const [payload, setPayload] = useState("{}");
  const [resourceId, setResourceId] = useState("");
  const [response, setResponse] = useState(null);

  const getHeaders = () => ({
    Authorization: `Bearer ${config.token}`,
    "x-gw-ims-org-id": config.orgId,
    "x-api-key": config.apiKey,
    "x-sandbox-name": config.sandbox,
    "Content-Type": config?.ContentType ? config.ContentType : "application/json",
    Accept: config.accept,
  });

  const handleSubmit = async (baseUrl) => {
    let url = baseUrl;
    let options = { headers: getHeaders(), method: "GET" };

    try {
      switch (apiType) {
        case "list":
          break;
        case "create":
          options = { ...options, method: "POST", body: payload };
          break;
        case "get":
          url = `${baseUrl}/${resourceId}`;
          break;
        case "put":
          url = `${baseUrl}/${resourceId}`;
          options = { ...options, method: "PUT", body: payload };
          break;
        case "patch":
          url = `${baseUrl}/${resourceId}`;
          options = { ...options, method: "PATCH", body: payload };
          break;
        case "delete":
          url = `${baseUrl}/${resourceId}`;
          options = { ...options, method: "DELETE" };
          break;
        case "bulk":
          url = `${baseUrl}/bulk-get`;
          options = { ...options, method: "POST", body: payload };
          break;
        default:
          break;
      }

      const res = await fetch(url, options);
      const data = res.status === 204 ? { status: "Deleted ✅" } : await res.json();
      setResponse(data);
    } catch (err) {
      setResponse({ error: err.message });
    }
  };

  return (
    <div>
      <select
        value={apiType}
        onChange={(e) => setApiType(e.target.value)}
        style={{ width: "100%" }}
      >
        <option value="list">List</option>
        <option value="create">Create</option>
        <option value="get">Get</option>
        <option value="put">PUT</option>
        <option value="patch">PATCH</option>
        <option value="delete">DELETE</option>
        <option value="bulk">Bulk GET</option>
      </select>

      {apiType !== "list" && apiType !== "create" && apiType !== "bulk" && (
        <TextInput
          label="Resource ID"
          value={resourceId}
          onChange={(e) => setResourceId(e.target.value)}
          placeholder="Enter ID"
        />
      )}

      {(apiType === "create" ||
        apiType === "put" ||
        apiType === "patch" ||
        apiType === "bulk") && (
        <TextAreaInput
          label="Request JSON Payload"
          value={payload}
          onChange={(e) => setPayload(e.target.value)}
        />
      )}

      <Button onClick={() => handleSubmit(config.baseUrl)}>🚀 Send Request</Button>

      <pre style={{ background: "#f4f4f4", padding: "10px", marginTop: "10px" }}>
        {response ? JSON.stringify(response, null, 2) : "No response yet"}
      </pre>
    </div>
  );
}
