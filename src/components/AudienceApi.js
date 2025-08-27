import React from "react";
import ApiRequest from "./ApiRequest";

export default function AudienceApi({ config }) {
    config.accept ="application/json";
  return (
    <ApiRequest
      config={{
        ...config,
        baseUrl: "https://platform.adobe.io/data/core/ups/audiences",
      }}
    />
  );
}
