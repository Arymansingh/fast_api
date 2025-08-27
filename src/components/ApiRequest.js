import React, { useState } from "react";
import { TextInput, TextAreaInput, Button } from "./CommonUi";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Typography,
  CircularProgress,
  Box,
  IconButton,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";

export default function ApiRequest({ config }) {
  const [apiType, setApiType] = useState("list");
  const [payload, setPayload] = useState("{}");
  const [resourceId, setResourceId] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const getHeaders = () => ({
    Authorization: `Bearer ${config.token}`,
    "x-gw-ims-org-id": config.orgId,
    "x-api-key": config.apiKey,
    "x-sandbox-name": config.sandbox,
    "Content-Type":
      config?.ContentType &&
      apiType !== "create" &&
      apiType !== "put" &&
      apiType !== "patch"
        ? config.ContentType
        : "application/json",
    Accept: config.accept,
  });

  const handleSubmit = async (baseUrl) => {
    let url = baseUrl;
    let options = { headers: getHeaders(), method: "GET" };

    setLoading(true);
    setResponse(null);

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
      const data =
        res.status === 204
          ? { status: "Deleted ✅" }
          : await res.json();
      setResponse(data);
    } catch (err) {
      setResponse({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!response) return;
    const blob = new Blob([JSON.stringify(response, null, 2)], {
      type: "text/plain",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "api-response.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <FormControl fullWidth margin="normal">
        <InputLabel>API Type</InputLabel>
        <Select
          value={apiType}
          onChange={(e) => setApiType(e.target.value)}
          label="API Type"
        >
          <MenuItem value="list">List</MenuItem>
          <MenuItem value="create">Create</MenuItem>
          <MenuItem value="get">Get</MenuItem>
          <MenuItem value="put">PUT</MenuItem>
          <MenuItem value="patch">PATCH</MenuItem>
          <MenuItem value="delete">DELETE</MenuItem>
          <MenuItem value="bulk">Bulk GET</MenuItem>
        </Select>
      </FormControl>

      {apiType !== "list" &&
        apiType !== "create" &&
        apiType !== "bulk" && (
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

      <Button onClick={() => handleSubmit(config.baseUrl)}>
        🚀 Send Request
      </Button>

      <Paper
        elevation={2}
        style={{
          marginTop: "15px",
          padding: "10px",
          background: "#fafafa",
          minHeight: "100px",
          position: "relative",
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="subtitle2">Response</Typography>
          {response && (
            <>
              <IconButton
                size="small"
                color="primary"
                onClick={handleDownload}
                title="Download Response"
              >
            
              <DownloadIcon fontSize="small" />
            </IconButton>
            </>
              
          )}
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" p={2}>
            <CircularProgress size={24} />
            <Typography variant="body2" style={{ marginLeft: "10px" }}>
              Loading...
            </Typography>
          </Box>
        ) : (
          <div
            style={{
              resize: "vertical",
              overflow: "auto",
              maxHeight: "400px",
              border: "1px solid #ddd",
              padding: "10px",
              marginTop: "10px",
              background: "#fefefe",
            }}
          >
            <pre style={{ margin: 0 }}>
              {response ? JSON.stringify(response, null, 2) : "No response yet"}
            </pre>
          </div>
        )}
      </Paper>
    </div>
  );
}
