---
name: domain-research-planner
description: Analyze a natural-language research or learning goal, clarify the user's intent, generate web-search queries, synthesize retrieved evidence, and decompose the domain into an ordered Topic Map and executable research tasks. Use when a user wants to start researching a field, build a learning roadmap, plan a literature review, turn a broad topic into subtopics, or decide what to search and study next.
---

# Domain Research Planner

Turn an underspecified field into a reviewable research plan. Keep intent, retrieved evidence, model inference, and future work visibly separate.

## Workflow

1. Parse the request into:
   - domain;
   - current level;
   - target depth;
   - focus;
   - time constraint;
   - preferred output language.
2. Preserve explicit constraints. Infer only missing fields and label them as defaults.
3. Generate 3–6 diverse search queries:
   - one field overview query;
   - one foundational or canonical-source query;
   - one recent-progress query;
   - one methods or taxonomy query;
   - one application query when relevant.
4. Prefer primary sources, surveys, official documentation, and recognized research organizations. Avoid treating snippets as verified conclusions.
5. Build the Topic Map only after inspecting available search results.
6. Design a staged capability path before naming individual Topics. Each stage must have an entry condition, a capability milestone, and an observable output.
7. Separate Topics into `prerequisite`, `core`, and `extension`, but do not treat these as three flat buckets. Connect them into a primary learning spine with optional branches.
8. Give every Topic a concrete learning objective, depth, difficulty, rationale, estimated time, prerequisite IDs, stage, sequence, capability gain, deliverable, and assessment criterion.
9. Create executable tasks that name an action and a deliverable. Do not use vague tasks such as “learn more.”
10. Mark whether live retrieval was actually executed. If no search provider is configured, return the queries and set `retrieval_status` to `not_executed`.
11. Return JSON only. Never wrap JSON in Markdown fences.

## Planning Rules

- Keep the first plan between 6 and 12 Topics.
- Prefer a learnable dependency path over an exhaustive ontology.
- Build 3–5 ordered stages. A stage is a capability transition, not merely a category label.
- Make the progression visible: foundations → mechanism → analysis/practice → synthesis/application. Adjust names to the domain.
- Every non-root Topic must explain what earlier capability it consumes and what later capability it unlocks.
- Include at least one synthesis or transfer milestone that requires combining multiple earlier Topics.
- Avoid parallel lists of similarly broad nouns. Topic granularity should be consistent enough that each node can be studied and assessed.
- Use stable kebab-case IDs.
- Make prerequisites acyclic.
- Do not claim that a source supports a Topic unless that source was retrieved.
- Put uncertain or fast-changing material into extension Topics.
- Keep source summaries factual and short.
- Match the user's language.

## Output Contract

Return one object with this shape:

```json
{
  "project": {
    "title": "string",
    "domain": "string",
    "goal": "string",
    "current_level": "beginner|intermediate|advanced",
    "target_level": "beginner|intermediate|advanced",
    "focus": ["string"],
    "estimated_hours": 8,
    "retrieval_status": "executed|partial|not_executed"
  },
  "search_queries": [
    {
      "query": "string",
      "purpose": "overview|foundations|recent|methods|applications"
    }
  ],
  "sources": [
    {
      "title": "string",
      "url": "string",
      "summary": "string",
      "query": "string"
    }
  ],
  "path_stages": [
    {
      "id": "stage-1",
      "title": "string",
      "sequence": 1,
      "purpose": "string",
      "entry_criteria": ["string"],
      "milestone": "string",
      "stage_output": "string"
    }
  ],
  "topics": [
    {
      "id": "string",
      "title": "string",
      "type": "prerequisite|core|extension",
      "description": "string",
      "learning_objective": "string",
      "difficulty": "beginner|intermediate|advanced",
      "depth": "overview|standard|deep",
      "stage_id": "stage-1",
      "sequence": 1,
      "prerequisite_ids": ["string"],
      "capability_gain": "string",
      "deliverable": "string",
      "assessment": "string",
      "rationale": "string",
      "estimated_minutes": 45,
      "source_urls": ["string"]
    }
  ],
  "relations": [
    {
      "from": "topic-id",
      "to": "topic-id",
      "type": "prerequisite|includes|contrasts|extends"
    }
  ],
  "tasks": [
    {
      "id": "string",
      "topic_id": "string",
      "title": "string",
      "action": "search|read|compare|synthesize|verify|practice",
      "deliverable": "string",
      "priority": "high|medium|low",
      "depends_on": ["task-id"]
    }
  ],
  "assumptions": ["string"],
  "warnings": ["string"]
}
```

Before returning, verify that all referenced Topic and task IDs exist.
