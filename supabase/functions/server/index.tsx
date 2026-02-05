import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-fefe718f/health", (c) => {
  return c.json({ status: "ok" });
});

// IVR Call logging endpoint
app.post("/make-server-fefe718f/ivr/log-call", async (c) => {
  try {
    const body = await c.req.json();
    const { phoneNumber, name, aadhar, visitType, action, callStatus } = body;

    if (!phoneNumber || !visitType || !action || !callStatus) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const callId = `call_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const timestamp = new Date().toISOString();

    const callData = {
      id: callId,
      phoneNumber,
      name: name || "Unknown",
      aadhar: aadhar || "Not Provided",
      visitType,
      action, // "booking" or "cancelling"
      callStatus, // "success" or "fail"
      timestamp,
    };

    // Store the call log
    await kv.set(`ivr_call:${callId}`, callData);
    
    // Also add to a list for easy retrieval
    const existingCalls = await kv.get("ivr_calls_list") || [];
    existingCalls.unshift(callData); // Add to beginning
    await kv.set("ivr_calls_list", existingCalls);

    console.log(`IVR call logged: ${callId} - ${phoneNumber} - ${visitType} - ${action} - ${callStatus}`);

    return c.json({ success: true, callId, data: callData });
  } catch (error) {
    console.error("Error logging IVR call:", error);
    return c.json({ error: `Failed to log IVR call: ${error}` }, 500);
  }
});

// Get all IVR call logs
app.get("/make-server-fefe718f/ivr/calls", async (c) => {
  try {
    const calls = await kv.get("ivr_calls_list") || [];
    return c.json({ success: true, calls });
  } catch (error) {
    console.error("Error fetching IVR calls:", error);
    return c.json({ error: `Failed to fetch IVR calls: ${error}` }, 500);
  }
});

// Get specific IVR call by ID
app.get("/make-server-fefe718f/ivr/call/:id", async (c) => {
  try {
    const callId = c.req.param("id");
    const call = await kv.get(`ivr_call:${callId}`);
    
    if (!call) {
      return c.json({ error: "Call not found" }, 404);
    }
    
    return c.json({ success: true, call });
  } catch (error) {
    console.error("Error fetching IVR call:", error);
    return c.json({ error: `Failed to fetch IVR call: ${error}` }, 500);
  }
});

Deno.serve(app.fetch);