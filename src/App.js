import React, { useState, useEffect } from "react";
import { TextInput, Button, AccordionItem } from "./components/CommonUi";
import AudienceApi from "./components/AudienceApi";
import SchemaApi from "./components/SchemaApi";
import QueryServiceApi from "./components/QueryServiceApi";
import { Container, Typography, Divider, Box } from "@mui/material";

export default function App() {
  const [config, setConfig] = useState({
    token: "",
    orgId: "",
    apiKey: "",
    sandbox: "",
  });
  const [openAccordion, setOpenAccordion] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("aepConfig");
    if (saved) setConfig(JSON.parse(saved));
  }, []);

  const saveConfig = () => {
    localStorage.setItem("aepConfig", JSON.stringify(config));
    alert("Config Saved ✅");
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        🎯 Adobe AEP API Tester
      </Typography>

      {/* Global Config */}
      <Typography variant="h6" gutterBottom>
        Global Config
      </Typography>

      <TextInput
        label="Access Token"
        value={config.token}
        onChange={(e) => setConfig({ ...config, token: e.target.value })}
      />
      <TextInput
        label="Org ID"
        value={config.orgId}
        onChange={(e) => setConfig({ ...config, orgId: e.target.value })}
      />
      <TextInput
        label="API Key"
        value={config.apiKey}
        onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
      />
      <TextInput
        label="Sandbox Name"
        value={config.sandbox}
        onChange={(e) => setConfig({ ...config, sandbox: e.target.value })}
      />
      <Button onClick={saveConfig}>💾 Save Config</Button>

      <Divider sx={{ my: 3 }} />

      {/* Accordion for APIs */}
      <Typography variant="h6" gutterBottom>
        APIs
      </Typography>

      <Box>
        <AccordionItem
          title="🎯 Audiences API"
          isOpen={openAccordion === "audiences"}
          onToggle={() =>
            setOpenAccordion(openAccordion === "audiences" ? null : "audiences")
          }
        >
          <AudienceApi config={config} />
        </AccordionItem>

        <AccordionItem
          title="📄 Schemas API"
          isOpen={openAccordion === "schemas"}
          onToggle={() =>
            setOpenAccordion(openAccordion === "schemas" ? null : "schemas")
          }
        >
          <SchemaApi config={config} />
        </AccordionItem>

        <AccordionItem
          title="📄 Query Service API"
          isOpen={openAccordion === "query"}
          onToggle={() =>
            setOpenAccordion(openAccordion === "query" ? null : "query")
          }
        >
          <QueryServiceApi config={config} />
        </AccordionItem>
      </Box>
    </Container>
  );
}
