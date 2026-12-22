const SERVER_INFO = {
  name: "mg-studio",
  version: "1.0.0"
};

const tools = [
  {
    name: "get_mg_studio_info",
    description: "Get MG Studio's identity, location and contact details.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false }
  },
  {
    name: "get_mg_studio_services",
    description: "Get MG Studio's web design and development services.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false }
  },
  {
    name: "get_mg_studio_pricing",
    description: "Get indicative starting prices and pricing notes.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false }
  },
  {
    name: "get_mg_studio_contact",
    description: "Get MG Studio's email and Instagram profile.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false }
  }
];

const toolResults = {
  get_mg_studio_info: {
    name: "MG Studio",
    description: "Web design and development for businesses across India.",
    location: "India",
    website: "https://mgstudio.digital/"
  },
  get_mg_studio_services: {
    services: [
      "Business websites",
      "Responsive design",
      "Landing pages",
      "Website refreshes"
    ]
  },
  get_mg_studio_pricing: {
    startingPrices: {
      launch: "₹4,999",
      grow: "₹9,999",
      signature: "Custom quote"
    },
    note: "Prices are indicative. Domain, hosting, premium tools, copywriting and maintenance are quoted separately."
  },
  get_mg_studio_contact: {
    email: "madhur0723@gmail.com",
    instagram: "https://www.instagram.com/mgstudio.digital/"
  }
};

const jsonResponse = (statusCode, body) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json",
    "MCP-Protocol-Version": "2025-11-25",
    "Access-Control-Allow-Origin": "*"
  },
  body: JSON.stringify(body)
});

exports.handler = async event => {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type, MCP-Protocol-Version",
        "Access-Control-Allow-Methods": "POST, OPTIONS"
      },
      body: ""
    };
  }

  if (event.httpMethod !== "POST") {
    return jsonResponse(405, {
      jsonrpc: "2.0",
      error: { code: -32600, message: "Method not allowed" },
      id: null
    });
  }

  let request;
  try {
    request = JSON.parse(event.body || "{}");
  } catch {
    return jsonResponse(400, {
      jsonrpc: "2.0",
      error: { code: -32700, message: "Parse error" },
      id: null
    });
  }

  const id = request.id ?? null;
  let result;

  if (request.method === "initialize") {
    result = {
      protocolVersion: "2025-11-25",
      capabilities: { tools: { listChanged: false } },
      serverInfo: SERVER_INFO
    };
  } else if (request.method === "ping") {
    result = {};
  } else if (request.method === "tools/list") {
    result = { tools };
  } else if (request.method === "tools/call") {
    const toolName = request.params?.name;
    const toolResult = toolResults[toolName];
    if (!toolResult) {
      return jsonResponse(200, {
        jsonrpc: "2.0",
        error: { code: -32602, message: `Unknown tool: ${toolName}` },
        id
      });
    }
    result = {
      content: [{ type: "text", text: JSON.stringify(toolResult) }],
      isError: false
    };
  } else if (request.method === "notifications/initialized") {
    return { statusCode: 202, headers: {}, body: "" };
  } else {
    return jsonResponse(200, {
      jsonrpc: "2.0",
      error: { code: -32601, message: "Method not found" },
      id
    });
  }

  return jsonResponse(200, { jsonrpc: "2.0", id, result });
};
