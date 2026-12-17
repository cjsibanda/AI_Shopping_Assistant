# AI_Shopping_Assistant
AI-Powered E-commerce Product Finder &amp; Shopping Assistant

# Folder Layout

<img width="393" height="440" alt="Folder_Structure" src="https://github.com/user-attachments/assets/d078c98c-1a79-4688-80a3-acfb79f8ed72" />

### Core AI & Agent Logic 
- **agent.ts** [The Brain]: Handles the main LLM orchestration loop and sends user prompts
- **prompt.ts** [The Persona]: Stores system prompts, guardrails, and formatting rules
- **embeddings.ts** [Semantic Search]: converts user queries and product descriptions into vector embeddings

### Data & Catalog Layer
- **catalog.json** [Inventory]: Mock dataset of products (names, prices, categories, images?)
- **db.ts**? [Database Client]: Connects to a vector database

### API Backend Layer
- **chat/route.ts** [Endpoint]: Receives messages from the frontend and triggers agent.ts

### Frontend UI Components
- **ChatInterface.tsx**: the main conversational container managing message history
- **ProductCard.tsx**: UI Card rendered inside the chat when the AI returns the product results

### Config & Testing
- **env.local**: Important Keys and URLS
- **package.json**: Manages dependencies like zod, AI SDK & frontend framework
- **tools.test.ts**? [??]: will contain tests verifying that searchProducts and checkInventory handle edge cases without crashing AI loop.



