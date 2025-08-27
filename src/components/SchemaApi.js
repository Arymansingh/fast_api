import React from "react";
import ApiRequest from "./ApiRequest";

export default function SchemaApi({ config }) {
    config.accept ="application/vnd.adobe.xed-id+json";
  return (
    <ApiRequest
      config={{
        ...config,
        ContentType: "application/vnd.adobe.xed-id+json",
        baseUrl:
          "https://platform.adobe.io/data/foundation/schemaregistry/tenant/schemas",
      }}
    />
  );
}
