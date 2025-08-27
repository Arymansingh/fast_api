import React from "react";
import ApiRequest from "./ApiRequest";

export default function QueryServiceApi({ config }) {
    config.accept ="application/json";
  return (
    <ApiRequest
      config={{
        ...config,
        baseUrl: "https://platform.adobe.io/data/foundation/query/queries",
      }}
    />
  );
}
