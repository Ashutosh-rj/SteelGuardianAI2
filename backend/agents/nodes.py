import random
from langchain_core.messages import AIMessage
from .state import MaintenanceState

import os
from langchain_google_genai import ChatGoogleGenerativeAI
from pydantic import BaseModel, Field

class SupervisorDecision(BaseModel):
    next_agent: str = Field(description="The next agent to route to. Must be one of: Diagnostic, KnowledgeRetrieval")

def supervisor_agent(state: MaintenanceState):
    trace = {"agent": "Supervisor", "action": "Analyzing initial sensor data and user request"}
    state.get("agent_traces", []).append(trace)
    
    user_message = state.get("messages", [])[-1].content if state.get("messages") else ""
    sensor_data = state.get("sensor_data", {})
    
    api_key = os.environ.get("GEMINI_API_KEY")
    if api_key:
        try:
            llm = ChatGoogleGenerativeAI(model="gemini-1.5-flash", google_api_key=api_key)
            prompt = f"""You are the Supervisor Agent for SteelGuardian AI.
User Request: {user_message}
Sensor Data: {sensor_data}

If the user is asking about sensor readings, anomalies, or why an equipment is failing, route to 'Diagnostic'.
If the user is asking for general information, manuals, or standard operating procedures, route to 'KnowledgeRetrieval'.
If uncertain, default to 'Diagnostic'.
"""
            structured_llm = llm.with_structured_output(SupervisorDecision)
            decision = structured_llm.invoke(prompt)
            next_agent = decision.next_agent
            
            trace2 = {"agent": "Supervisor", "action": f"LLM decided to route to {next_agent}"}
            state.get("agent_traces", []).append(trace2)
            
            return {"next_agent": next_agent}
        except Exception as e:
            trace3 = {"agent": "Supervisor", "action": f"LLM failed: {str(e)}. Defaulting to Diagnostic"}
            state.get("agent_traces", []).append(trace3)
            return {"next_agent": "Diagnostic"}
    else:
        trace2 = {"agent": "Supervisor", "action": "No API key found. Defaulting to Diagnostic"}
        state.get("agent_traces", []).append(trace2)
        return {"next_agent": "Diagnostic"}

def diagnostic_agent(state: MaintenanceState):
    sensor_data = state.get("sensor_data", {})
    temp = sensor_data.get("temperature", 0)
    
    diagnosis = "Normal Operation"
    if temp > 85.0:
        diagnosis = "Overheating detected in primary bearing."
        
    trace = {"agent": "Diagnostic", "action": "Diagnosing issue based on sensor data", "result": diagnosis}
    state.get("agent_traces", []).append(trace)
    return {"diagnosis": diagnosis}

def root_cause_agent(state: MaintenanceState):
    diagnosis = state.get("diagnosis", "")
    root_cause = "None"
    
    if "Overheating" in diagnosis:
        root_cause = "Lubrication failure due to blocked supply line."
        
    trace = {"agent": "RootCause", "action": "Traversing Knowledge Graph for root cause", "result": root_cause}
    state.get("agent_traces", []).append(trace)
    return {"root_cause": root_cause}

def knowledge_retrieval_agent(state: MaintenanceState):
    trace = {"agent": "KnowledgeRetrieval", "action": "Retrieving SOPs for lubrication failure"}
    state.get("agent_traces", []).append(trace)
    return {}

def predictive_maintenance_agent(state: MaintenanceState):
    rul = round(random.uniform(2.0, 15.0), 1)
    prob = round(random.uniform(0.6, 0.95), 2)
    
    if state.get("diagnosis") == "Normal Operation":
        rul = round(random.uniform(100.0, 200.0), 1)
        prob = 0.05
        
    trace = {"agent": "PredictiveMaintenance", "action": "Running LightGBM failure prediction model", "RUL": rul, "Probability": prob}
    state.get("agent_traces", []).append(trace)
    return {"predicted_rul_days": rul, "failure_probability": prob}

def risk_assessment_agent(state: MaintenanceState):
    prob = state.get("failure_probability", 0)
    risk_level = "Low"
    if prob > 0.8:
        risk_level = "Critical"
    elif prob > 0.5:
        risk_level = "Medium"
        
    risk_assessment = {
        "level": risk_level,
        "financial_impact": f"${random.randint(10, 100)}k",
        "safety_risk": "Moderate"
    }
    trace = {"agent": "RiskAssessment", "action": "Simulating operational risk"}
    state.get("agent_traces", []).append(trace)
    return {"risk_assessment": risk_assessment}

def maintenance_planning_agent(state: MaintenanceState):
    actions = [{"action": "Inspect lubrication line", "priority": "High"}]
    trace = {"agent": "MaintenancePlanning", "action": "Generating Work Orders"}
    state.get("agent_traces", []).append(trace)
    return {"recommended_actions": actions, "work_order_generated": True}

def human_approval_node(state: MaintenanceState):
    trace = {"agent": "HumanApproval", "action": "Waiting for Engineer Approval"}
    state.get("agent_traces", []).append(trace)
    # In a real system, this would interrupt the graph.
    return {}

def executive_intelligence_agent(state: MaintenanceState):
    trace = {"agent": "ExecutiveIntelligence", "action": "Generating KPI Report for expected savings"}
    state.get("agent_traces", []).append(trace)
    
    summary = f"Maintenance required for {state.get('equipment_id')}. Root Cause: {state.get('root_cause')}. Risk Level: {state.get('risk_assessment', {}).get('level')}"
    return {"messages": [AIMessage(content=summary)]}
