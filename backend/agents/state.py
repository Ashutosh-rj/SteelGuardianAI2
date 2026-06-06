from typing import TypedDict, Annotated, List, Dict, Any
from langgraph.graph.message import add_messages
from langchain_core.messages import BaseMessage

class MaintenanceState(TypedDict):
    """
    State representing the entire maintenance decision flow.
    """
    messages: Annotated[List[BaseMessage], add_messages]
    
    # Core Data
    equipment_id: str
    sensor_data: Dict[str, Any]
    
    # Findings
    diagnosis: str
    root_cause: str
    predicted_rul_days: float
    failure_probability: float
    
    # Risk & Planning
    risk_assessment: Dict[str, Any]
    recommended_actions: List[Dict[str, Any]]
    work_order_generated: bool
    
    # Meta
    next_agent: str
    agent_traces: List[Dict[str, Any]]
