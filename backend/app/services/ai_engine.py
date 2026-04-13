from langchain_huggingface import HuggingFaceEndpoint
from langchain.prompts import PromptTemplate
from ..core.config import settings

class AIEngine:
    def __init__(self):
        # We replace commercial OpenAI with an Open Source model like Mistral-7B via HuggingFace
        repo_id = "mistralai/Mistral-7B-Instruct-v0.2"
        
        # In a real scenario, you'd use your HUGGINGFACE_API_KEY from settings
        # Providing a mock key if none exists to prevent crashes during demo
        api_token = getattr(settings, "HUGGINGFACE_API_KEY", "hf_mock_key")
        
        try:
            self.llm = HuggingFaceEndpoint(
                repo_id=repo_id, 
                huggingfacehub_api_token=api_token,
                temperature=0.7,
                max_new_tokens=300
            )
        except Exception:
            self.llm = None
            print("[WARNING] HuggingFace LLM failed to initialize. Ensure API token is set.")

    def generate_proposal(self, job_title: str, tone: str, skills: list) -> str:
        prompt = PromptTemplate(
            input_variables=["job_title", "tone", "skills"],
            template="""[INST] You are an elite freelance developer writing a {tone} proposal.
            The client needs a {job_title}. 
            Your core skills are: {skills}.
            Write a 3-sentence proposal. Do not use robotic words. Get straight to the point.
            [/INST]"""
        )
        
        if not self.llm:
            return f"Mock Open-Source LangChain Proposal for {job_title}!"
            
        formatted_prompt = prompt.format(job_title=job_title, tone=tone, skills=", ".join(skills))
        return self.llm.invoke(formatted_prompt)

    def calculate_quality_score(self, job_description: str) -> float:
        prompt = PromptTemplate(
            input_variables=["job_description"],
            template="""[INST] Evaluate the following job description out of 100 based on clarity and scam-potential:
            "{job_description}"
            Only return a number between 0 and 100.
            [/INST]"""
        )
        
        if not self.llm:
            return 85.0 # Mock fallback
            
        try:
            result = self.llm.invoke(prompt.format(job_description=job_description))
            # Safely parse the number returned by the Open Source LLM
            score = float(''.join(filter(str.isdigit, result)))
            return min(100.0, max(0.0, score))
        except:
            return 70.0 # Error fallback

ai_engine_service = AIEngine()
