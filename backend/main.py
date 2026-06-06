from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import asyncio
import json
import random
from typing import Dict, Any, List
from dotenv import load_dotenv

load_dotenv()

from agents.workflow import app_graph
from langchain_core.messages import HumanMessage
from prometheus_client import generate_latest, CONTENT_TYPE_LATEST
from fastapi import Response

app = FastAPI(
    title="SteelGuardian AI",
    description="Autonomous Maintenance Decision Intelligence Platform API",
    version="1.0.0"
)

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For hackathon
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AgentRequest(BaseModel):
    equipment_id: str
    message: str
    sensor_data: Dict[str, Any]

import logging
from fastapi import HTTPException

# Configure standard logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger("SteelGuardianAPI")

@app.post("/api/agent/invoke")
async def invoke_agent(req: AgentRequest):
    logger.info(f"Received request for {req.equipment_id}: {req.message}")
    
    # Initialize state
    state = {
        "messages": [HumanMessage(content=req.message)],
        "equipment_id": req.equipment_id,
        "sensor_data": req.sensor_data,
        "agent_traces": []
    }
    
    try:
        # Run the graph
        logger.info("Invoking LangGraph workflow...")
        result = app_graph.invoke(state)
        logger.info("Workflow completed successfully.")
        
        return {
            "equipment_id": result.get("equipment_id"),
            "diagnosis": result.get("diagnosis"),
            "root_cause": result.get("root_cause"),
            "predicted_rul_days": result.get("predicted_rul_days"),
            "failure_probability": result.get("failure_probability"),
            "risk_assessment": result.get("risk_assessment"),
            "recommended_actions": result.get("recommended_actions"),
            "traces": result.get("agent_traces"),
            "final_message": result.get("messages")[-1].content if result.get("messages") else ""
        }
    except Exception as e:
        logger.error(f"Error during agent invocation: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Agent workflow failed: {str(e)}")

@app.get("/")
async def root():
    return {"message": "Welcome to SteelGuardian AI API"}

# Prometheus metrics endpoint
@app.get("/metrics")
async def metrics():
    return Response(content=generate_latest(), media_type=CONTENT_TYPE_LATEST)

@app.get("/health")
async def health_check():
    return {"status": "healthy", "components": {"database": "ok", "graph": "ok", "agents": "ok"}}

# Mock Sensor Data Streaming
class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)

manager = ConnectionManager()

@app.websocket("/ws/sensors")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Generate mock sensor data
            data = {
                "equipment_id": "Pump-12",
                "temperature": round(random.uniform(60.0, 90.0), 2),
                "vibration": round(random.uniform(0.1, 0.8), 3),
                "pressure": round(random.uniform(90.0, 110.0), 1),
                "status": "normal"
            }
            if data["temperature"] > 85.0:
                data["status"] = "warning"
            
            await manager.broadcast(json.dumps(data))
            await asyncio.sleep(1) # Send every second
    except WebSocketDisconnect:
        manager.disconnect(websocket)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
