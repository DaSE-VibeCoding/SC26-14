---
title: "Rethinking Memory Mechanisms of Foundation Agents in the Second Half: A Survey"
method_name: "Foundation Agent Memory Survey"
authors: []
year: null
venue: "unknown"
tags: ["agent-memory", "foundation-agents", "survey", "cognitive-memory", "memory-taxonomy", "evaluation-benchmarks"]
evidence_level: ar5iv_fulltext
evidence_source: "https://ar5iv.labs.arxiv.org/html/2602.06052"
arxiv_html: "https://ar5iv.labs.arxiv.org/html/2602.06052"
created: 2026-07-03
---

# 论文笔记：Rethinking Memory Mechanisms of Foundation Agents in the Second Half: A Survey

## 元信息
- **标题**: Rethinking Memory Mechanisms of Foundation Agents in the Second Half: A Survey
- **作者**: Wei-Chieh Huang, Weizhi Zhang, Yueqing Liang, 等（多位作者，详见原文）
- **年份**: 未提供
- **来源**: arXiv:2602.06052
- **链接**: [arXiv](https://arxiv.org/abs/2602.06052)

## 一句话总结
本文系统综述了基础智能体记忆机制，从记忆基质、认知机制和记忆主体三个维度构建统一分类法，并分析了记忆操作、学习策略、评估基准与应用。

## 核心贡献
- 提出三维统一分类法：记忆基质（内部/外部）、认知机制（情景、语义、感觉、工作、程序）、记忆主体（用户中心/智能体中心）。
- 系统分析了单智能体记忆操作（存储与索引、加载与检索、更新与刷新、压缩与总结、遗忘与保留）和多智能体记忆路由。
- 归纳了记忆管理的学习策略：提示、微调、强化学习。
- 整理了评估指标和基准，涵盖准确率、相似度、LLM评判等类别。
- 总结了12个应用领域（教育、科研、游戏、机器人等）的代表工作。

## 问题背景
### 要解决的问题
AI发展进入“下半场”，焦点从模型架构和基准分数转向真实世界效用。智能体需要在长周期、动态、用户依赖的环境中持续积累和管理大量信息，记忆成为弥合理想性能与现实应用差距的关键。

### 现有方法的局限
- 多数评估协议采用静态、短时、孤立的任务设置，无法反映真实交互的长期性和复杂性。
- 现有调查多按任务应用或管理策略组织，或采用神经科学类比，但缺乏对记忆基质和记忆主体的系统刻画，忽略了优化目标差异和设计维度间的互补关系。

### 本文的动机
- 提供统一的系统设计视角，将记忆与智能体系统设计选择联系起来。
- 从基质、认知机制、主体三个互补维度分类现有工作，并分析操作机制和学习策略。
- 综述评估方法和基准，并指出未来挑战。

## 方法详解
### 三维分类法
- **记忆基质 (Memory Substrate)**: 内部记忆（模型参数或隐状态） vs 外部记忆（向量数据库、知识图谱等）。
- **认知机制 (Cognitive Mechanism)**: 情景记忆（具体经历）、语义记忆（概念知识）、感觉记忆（原始输入缓存）、工作记忆（当前处理信息）、程序记忆（技能与动作模式）。
- **记忆主体 (Memory Subject)**: 用户中心（个性化、偏好） vs 智能体中心（任务执行、技能积累）。

### 记忆操作机制
#### 单智能体系统
- **存储与索引 (Storage & Index)**: 决定写什么、如何组织。
- **加载与检索 (Loading & Retrieval)**: 自适应触发、选择相关记忆。
- **更新与刷新 (Update & Refresh)**: 运行时维护上下文和KV状态。
- **压缩与总结 (Compression & Summarization)**: 将经验压缩为可重用知识。
- **遗忘与保留 (Forgetting & Retention)**: 控制记忆的长期可访问性。

#### 多智能体系统
- **记忆架构定义**: 分配专门角色和记忆。
- **路由协议**: 智能体间通信与协调。
- **隔离与冲突解决**: 确保数据一致性和高效协作。

### 学习策略
- **提示 (Prompting)**: 通过指令引导记忆行为。
- **微调 (Fine-tuning)**: 在记忆相关任务上训练模型。
- **强化学习 (Reinforcement Learning)**: 通过奖励信号优化记忆决策。

## 关键公式
证据中未提供完整关键公式，仅有零散符号：$k$, $\rightarrow$, $P_{t}$, $\alpha$, $K$, $n$, $\sim$, $\tau$, ${\tau}^{2}$, $\pi_{0.5}$, ${\tau}$。详情需阅读全文。

## 关键图表
- **Figure 1**: 基础智能体记忆路线图，按记忆基质和主体分类的时间线。
  ![Figure 1](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x1.png)
- **Figure 2**: 基础智能体记忆分类法，展示基质、认知机制和主体三个维度。
  ![Figure 2](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x2.png)
- **Figure 3**: 记忆相关研究累积发表趋势（2023-2025），按基质、认知机制和主体分布。
  ![Figure 3](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x3.png)
- **Table 1**: 五类认知记忆系统向智能体记忆设计方向的映射。
  ![Table 1](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x4.png)
- **Figure 6**: 基础智能体记忆系统操作机制，包括单/多智能体操作。
  ![Figure 6](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x5.png)
- **Figure 7**: 记忆系统学习策略：提示、微调、强化学习。
  ![Figure 7](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x6.png)
- **Figure 8**: 基础智能体记忆系统应用领域概览。
  ![Figure 8](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x7.png)
- **Figure 9**: 未来方向与挑战。
  ![Figure 9](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x8.png)

## 实验结果
### 评估指标
论文总结了三大类指标：
- **准确率基**: 准确率、F1、Recall@K、MAP、NDCG@K、成功率、Pass@K、内存完整性、假记忆率等。
- **相似度基**: ROUGE、BLEU、Distinct-n、BERTScore、FactScore、困惑度。
- **LLM评判基**: 响应正确性、忠实性、偏好遵循。

### 代表性基准
- **记忆中心基准**: MSC, DuLeMon, MemoryBank, PerLTQA, LoCoMo, DialSim, LOCCO, MemoryAgentBench, LongMemEval, HaluMem, MemBench, MemoryBench, ConvoMem 等。
- **智能体中心任务基准**: HotpotQA, WebArena, OSWorld, SWE-Bench, ALFRED, MineDojo, EgoSchema 等（涵盖文本、Web、OS、代码、机器人、游戏、视频等环境）。

### 应用领域
教育、科研、游戏与仿真、机器人、医疗、对话系统、工作流自动化、软件工程、在线流媒体与推荐、信息搜索、金融与会计、法律与咨询等。

完整表格请参考原文 Table 2-5。

## 批判性思考
### 优点
- 提供了统一的、多维度的分类框架，覆盖基质、认知机制和主体，系统性强。
- 详细分析了单/多智能体的记忆操作和学习策略，具有工程指导价值。
- 整理了丰富的评估指标和基准，便于社区对比和复现。

### 局限性
- 作为调查，未提供定量比较或实验验证。
- 快速发展的领域可能使得部分总结在发布后迅速过时。
- 部分分类可能不够精细，某些工作可能位于多个类别边界。

### 潜在改进方向
- 增加对不同记忆设计选择的消融实验和性能对比。
- 引入动态记忆和学习策略的自动化搜索。
- 扩展到更多多模态和具身智能体场景。

### 可复现性评估
论文提供了 GitHub 仓库链接（AgentMemoryWorld/Awesome-Agent-Memory），但未提供代码或配置，复现调查结果需自行查阅引用的原始论文。

## 关联概念
- [[记忆基质]]
- [[认知记忆类型]]
- [[工作记忆]]
- [[情景记忆]]
- [[语义记忆]]
- [[程序记忆]]
- [[感觉记忆]]
- [[用户中心记忆]] vs [[智能体中心记忆]]
- [[内存检索]]
- [[记忆遗忘]]

## 速查卡片
| 维度 | 类别 | 说明 |
|------|------|------|
| 记忆基质 | 内部/外部 | 内部：模型参数；外部：向量库、知识图谱 |
| 认知机制 | 感觉/工作/情景/语义/程序 | 分别对应原始输入缓存、当前处理、具体经历、概念知识、技能 |
| 记忆主体 | 用户中心/智能体中心 | 用户中心：个性化；智能体中心：任务技能 |
| 单智能体操作 | 存储、加载、更新、压缩、遗忘 | 五类操作管理信息生命周期 |
| 多智能体记忆 | 架构定义、路由、隔离 | 协调多个智能体的记忆共享与冲突解决 |
| 学习策略 | 提示、微调、强化学习 | 提升记忆管理精确性 |

## 证据范围
- **证据等级**: ar5iv_fulltext
- **来源**: ar5iv 全文 HTML，包含所有图表和表格描述。
- **可能遗漏**: 部分章节的详细公式推导（如实验设置中的超参数）、完整参考文献列表、以及由于HTML渲染问题可能缺失的少量文本内容。
- **使用的具体内容**: 全文文本、所有Figure和Table的描述及其URL、表格的markdown内容。

---

## 全文资源索引（ar5iv 自动抽取）

> 本节由系统直接从 ar5iv HTML 抽取，用于保证 Figure、公式和 Table 可追溯；正文中的分析仍以论文笔记主体为准。

### 全部 Figure

#### Figure 1

![Figure 1](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x1.png)

Figure 1: Roadmap of Foundation Agent Memory . A timeline illustrating the trend of foundation agent memory frameworks, categorized by memory substrates and subjects (user or agent-centric).

#### Figure 2

![Figure 2](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x2.png)

Figure 2: The taxonomy of Foundation Agent Memory . The Memory Substrate (what form is represented) for foundation agents includes the internal and external memory. In the Memory Cognitive Mechanism (how memory functions) perspective, memories are categorized into episodic , semantic , sensory , working , and procedural memory. Based on the Memory Subject (who is supported) , the memory is characterized into user-centric and agent-centric perspectives.

#### Figure 3

![Figure 3](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x3.png)

Figure 3: Cumulative publication trends of memory-related research in LLM agents (2023 Q1 – 2025 Q4) . The plots illustrate the distribution of 218 collected papers across three key dimensions: memory substrate (left), memory cognitive mechanism (middle), and memory subject (right). The shaded region highlights the rapid acceleration of research output observed in 2025.

#### Figure 4

Figure 4: A taxonomy of the Foundation Agent Memory System

#### Figure 5

![Figure 5](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x4.png)

Table 1: Mapping five cognitive memory systems to their functional roles and corresponding memory design directions in foundation agents, with illustrative agent-level examples.

#### Figure 6

![Figure 6](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x5.png)

Figure 6: The Operation Mechanism of Foundation Agent Memory System . The diagram illustrates the complete operation mechanism of the foundation agent memory system. For single-agent system, it defines five core operations: storage & index , loading & retrieval , update & refresh , compression & summarization , and forgetting & retention , that govern how historical information is preserved and accessed to support downstream work. For multi-agent systems, the framework extends to address coordination challenges through memory architecture definitions , routing protocols , and isolation and conflict resolution strategies , ensuring data consistency and efficient collaboration across distributed agents.

#### Figure 7

![Figure 7](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x6.png)

Figure 7: Learning Policy for Foundation Agent Memory System . We illustrate how learning policies guide agents in deciding what to store, when to store it, how to represent it, and when and where to retrieve or discard memories.
The figure summarizes three common approaches, including prompting , fine-tuning , and reinforcement learning , that progressively improve memory decisions from imprecise memory management toward effective and accurate memory management.

#### Figure 8

![Figure 8](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/Icons/Octicons-mark-github.png)

Table 2: Metrics used in Foundation Agent Memory Evaluations .

#### Figure 9

![Figure 9](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/Icons/Octicons-mark-github.png)

Table 4: Overview of agent-centric task benchmarks.
Env —TEXT: Text/Document; WEB: Web; OS: Operating System/Desktop; APP: Application/API-centric; CODE: Code/Software Engineering; ROBOT: Embodied Robotics; GAME: Game/Simulation; VIDEO: Video (long-form); PAPER: Scientific Paper/Research.
 
Interact —QA: Question Answering; MT: Multi-turn; GUI: Graphical UI; API: Tool/API Invocation; EXEC: Execution-based; MM: Multimodal; ACT: Action/Control.
 
Data —REAL: real-world; SIM: simulated/synthetic; MIX: mixed real+sim.
 
Abilities —MHOP: Multi-hop Reasoning; PLAN: Planning/Acting; STATE: State Tracking; GROUND: Grounding; TOOL: Tool Use; DEBUG: Debugging; CODEGEN: Code Generation; PATCH: Patch/Repair; TEMP: Temporal Reasoning; DIAL: Dialogue Management; TTL: Test-Time Learning.
 
Evaluation —SR: Success Rate / Solve Rate; PR: Pass Rate; GC: Goal Success; RR: Resolved Rate; LCRR: Longest Consecutive Correct Sequence.

#### Figure 10

![Figure 10](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x7.png)

Figure 8: Applications of the Foundation Agent Memory System . The diagram introduce the general application domain of the foundation agent memory system, including eduction , scientific research , gaming and simulation , robotics , dialog system , healthcare , workflow automation , software engineering , online stream and recommendation , information search , finance and accounting , legal and consulting .

#### Figure 11

Table 5: Summarization of representative agentic memory applications.

#### Figure 12

![Figure 12](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x8.png)

Figure 9: Future Directions and Challenges in Foundation Agent Memory . The diagram highlights key opportunities for the future argentic memory works, including memory for self-evolving agent , multi-agent memory organization , human-agent collaborative memory , memory efficiency , memory for multi-modal and embodied agent , memory for continuous learning , life-long personalization , real-world benchmarking and evaluation

### 全部公式（LaTeX 原文）

#### 公式 1

$$
k
$$

#### 公式 2

$$
\rightarrow
$$

#### 公式 3

$$
P_{t}
$$

#### 公式 4

$$
\alpha
$$

#### 公式 5

$$
K
$$

#### 公式 6

$$
n
$$

#### 公式 7

$$
\sim
$$

#### 公式 8

$$
\tau
$$

#### 公式 9

$$
{\tau}^{2}
$$

#### 公式 10

$$
\pi_{0.5}
$$

#### 公式 11

$$
{\tau}
$$

### 全部 Table

#### Table 1

| \rowcolor
Tablehead
Cognitive Type | Functional Role | Core research focuses in LLM agents (representative works) | Implementations |
| --- | --- | --- | --- |
| \rowcolor
Tablegroup
   Short-Term Memory |  |  |  |
| \rowcolor
Tablecolor
Sensory Memory | What is perceived . Brief retention of recent visual, auditory, or other sensory inputs before further processing. | Perceptual buffering and lightweight caching for multimodal streams, such as short-lived embedding queues and perceptual state buffers  ( He et al. , 2025b ; Fang et al. , 2025a ; Zhou et al. , 2025b ; Di et al. , 2025 ) .
Temporal gating and selection mechanisms that stabilize noisy or high-bandwidth observations for downstream reasoning and control  ( Mon-Williams et al. , 2025 ; Bjorck et al. , 2025 ; Black et al. , 2025 ; Ravi et al. , 2024 ; Liu et al. , 2025d ) . | Keep the last 2–5 seconds of audio and video frames (or recent sensor embeddings) to smooth perception and handle brief occlusions. |
| \rowcolor
Tablecolor2
Working Memory | What is currently handled .
Temporary holding and manipulation of current information. | Pre-write representation shaping that reduces what must enter the active context, including compression, folding, and abstraction-aware representations  ( Labate et al. , 2025 ; Kang et al. , 2025 ; Wu et al. , 2025c ; Sun et al. , 2025b ; Ye et al. , 2025b ) .
Online state maintenance under fixed budgets , including update, eviction, and runtime control of context and KV states during execution  ( Zhang et al. , 2025l ; Yuan et al. , 2025a ; Kim et al. , 2025b ; Liu et al. , 2025i ; Kwon et al. , 2023 ; Ni et al. , 2025 ) . | An in-progress reasoning state (chain of thought): “goal: refine the survey; earlier sections set the framing; the next revision should preserve framing consistency.” |
| \rowcolor
Tablegroup
   Long-Term Memory |  |  |  |
| \rowcolor
Tablecolor
Episodic Memory | What happened .
Contextual record of specific experiences. | Episode recording and structuring , including what to write, how to organize events and trajectories, and multi-scale episode formation  ( Rajesh et al. , 2025 ; Yeo et al. , 2025a ; b ; Anokhin et al. , 2024 ) .
Retrieval and reflection at decision time , including adaptive triggering, episode selection, and retention policies that shape long-term accessibility  ( Yeo et al. , 2025b ; Latimer et al. , 2025 ; Li et al. , 2025f ; Sarin et al. , 2025 ; Alqithami , 2025 ) . | A past interaction log: “last time you preferred a 2-page summary; the previous plan failed due to missing API keys,” stored with its time and situational context. |
| \rowcolor
Tablecolor2
Semantic Memory | What is known .
Conceptual and factual knowledge about the world. | Knowledge induction and organization into reusable representations, including memory graphs, schemas, and compact neural representations  ( Zhao et al. , 2025a ; Jia et al. , 2025a ; Li et al. , 2025d ; Rasmussen et al. , 2025 ; Behrouz et al. , 2024 ; Wang et al. , 2024l ; Pouransari et al. , 2025 ) .
Knowledge access and reliability control during reasoning, including selective activation, validation, and continual revision under distribution shift  ( Jimenez Gutierrez et al. , 2024 ; Wang et al. , 2025m ; Rezazadeh et al. , 2025b ; Yan et al. , 2025b ; Wang et al. , 2024f ; Alqithami , 2025 ) . | A knowledge base: entities or facts (e.g., project info, preferences, definitions) retrieved by query and checked for reliability. |
| \rowcolor
Tablecolor
Procedural Memory | How to act .
Skills and action patterns. | Skill induction and packaging , learning reusable procedures from experience, tools, or interaction traces  ( Hong et al. , 2023 ; Fang et al. , 2025b ; Han et al. , 2025 ; Zhang et al. , 2025c ; Xia et al. , 2025 ) .
Skill execution, composition, and adaptation , invoking and refining procedures under changing contexts over long horizons  ( Ouyang et al. , 2025 ; Li et al. , 2025h ; Tablan et al. , 2025 ; Terranova et al. , 2025 ; Wang and Chen , 2025 ) . | A reusable workflow or tool skill: “search → \rightarrow read → \rightarrow extract → \rightarrow cite,” or “debug with sanitizer,” invoked as a routine. |

#### Table 2

| Metric | Short Description | Representative Benchmark(s) |
| --- | --- | --- |
| \rowcolor MetricAccBg
   Accuracy-Based Metrics |  |  |
| Accuracy / Memory Accuracy | Proportion of instances answered correctly, computed at the benchmark granularity (e.g., question-, turn-, session-, or task-level). | HotpotQA  ( Yang et al. , 2018 ) , PerLTQA  ( Du et al. , 2024 ) , MemoryBank  ( Zhong et al. , 2024 ) |
| F1 Score | Harmonic mean of precision and recall, computed at token level and optionally aggregated to question, turn, or session level. | MuSiQue  ( Trivedi et al. , 2022 ) , MSC  ( Xu et al. , 2022a ) , PerLTQA  ( Du et al. , 2024 ) |
| Recall@K | Evaluates retrieval success by checking if relevant evidence appears within the top- k k results. | LongMemEval  ( Wu et al. , 2025a ) , PerLTQA  ( Du et al. , 2024 ) |
| Mean Average Precision (MAP) | Averages precision at ranks of relevant items, then averages across queries. | PerLTQA  ( Du et al. , 2024 ) , PMR  ( Kohar and Krishnan , 2025 ) |
| NDCG@K | Measures ranked relevance at cutoff K K by prioritizing top positions. | LongMemEval  ( Wu et al. , 2025a ) , PMR  ( Kohar and Krishnan , 2025 ) |
| Success Rate (SR) / Goal Completion (GC) | Fraction of interactive tasks completed under environment-defined success checkers, typically measured at the task or episode level. | WebArena  ( Zhou et al. , 2024 ) , OSWorld  ( Xie et al. , 2024 ) , MineDojo  ( Fan et al. , 2022 ) |
| Pass@K / Resolved Rate (RR) | Probability a correct solution appears among top- k k samples (Pass@K), or issues resolved end-to-end (RR). | HumanEval  ( Chen et al. , 2021 ) , SWE-Bench  ( Jimenez et al. , 2025 ) |
| Memory Integrity (MI) | Completeness of memory extraction, measured by coverage or recall over memory points. | HaluMem  ( Chen et al. , 2025a ) |
| False Memory Rate (FMR) | Rate of introducing hallucinated memories, including fabricated or incorrect updates. | HaluMem  ( Chen et al. , 2025a ) |
| \rowcolor MetricSimBg
   Similarity-Based Metrics |  |  |
| ROUGE | Measures overlap between generated and reference text using ROUGE. It is widely used for summarization. | LoCoMo  ( Maharana et al. , 2024 ) , MemoryBench  ( Ai et al. , 2025 ) |
| BLEU | n n -gram precision overlap with reference. It is commonly used for dialogue generation. | DuLeMon  ( Xu et al. , 2022b ) , LoCoMo  ( Maharana et al. , 2024 ) |
| Distinct- n n | Calculates the ratio of unique n n -grams to measure lexical diversity and discourage repetition. | DuLeMon  ( Xu et al. , 2022b ) , MADial-Bench ( He et al. , 2025a ) |
| BERTScore | Embedding-based semantic similarity between candidate and reference. | LoCoMo  ( Maharana et al. , 2024 ) , MADial-Bench ( He et al. , 2025a ) |
| FactScore | Fact-level faithfulness: extracts atomic claims and measures the fraction supported by retrieved evidence. | LoCoMo  ( Maharana et al. , 2024 ) , Face4Rag  ( Xu et al. , 2024b ) |
| Perplexity | Likelihood-based metric of predicting reference text, typically token-level and aggregated over sessions. | MSC  ( Xu et al. , 2022a ) , DuLeMon  ( Xu et al. , 2022b ) |
| \rowcolor MetricJudgeBg
   LLM-as-a-Judge Metrics (JUDGE) |  |  |
| Response Correctness | A strong LLM judges whether the response answers the query or satisfies constraints. | LongMemEval  ( Wu et al. , 2025a ) , MemTrack  ( Deshpande et al. , 2025 ) |
| Faithfulness / Groundedness | Judge checks that response claims are grounded in retrieved context or memory, or check whether the citations support the claims. | SeekBench  ( Shao et al. , 2025 ) , LiveResearchBench  ( Wang et al. , 2025f ) |
| Preference Following | Judge evaluates preference following by checking whether the output satisfies user-stated preferences or constraints. | PrefEval  ( Zhao et al. , 2025b ) , BEAM  ( Tavakoli et al. , 2025 ) , ConvoMem  ( Pakhomov et al. , 2025 ) |

#### Table 3

| Name | #Sess. | #Q | Max Tok. | FE | MR | TR | UR | CS | FR | UP | AS | IC | AB | Res. | Link | Evaluation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MSC | 5K | – | 1K | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | ✗ | Real |  | Perplexity |
| DuLeMon | 27,501 | – | 1K | ✓ | ✓ | ✗ | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | ✗ | Real |  | F1, Recall@k, BLEU, Distinct-n |
| MemoryBank | 300 | 194 | 5K | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | SIM |  | Retrieval Accuracy, RC, CC |
| PerLTQA | 3,409 | 8,593 | 1M | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✗ | SIM |  | Accuracy, F1, Recall@k, MAP |
| LoCoMo | 1K | 7,512 | 10K | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | MIX |  | F1, ROUGE, BLEU, MM-R |
| DialSim | ∼ \sim 1,300 | 1M | 367K | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | MIX |  | Accuracy |
| LOCCO | 3,080 | 2,981 | – | ✓ | ✗ | ✓ | ✗ | ✗ | ✓ | ✓ | ✗ | ✗ | ✗ | SIM |  | Accuracy, MRS |
| MemoryAgentBench | 130 | 207 | 1.44M | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | SIM |  | Accuracy, F1, AR, TTL, LRU, SF |
| LongMemEval | 50K | 500 | 1.5M | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | MIX |  | JUDGE, Recall@K, NDCG@K |
| HaluMem | 1,387 | 3,467 | 1M | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | MIX |  | MA, MI, FMR |
| PersonaMem | 60 | ∼ \sim 6K | 1M | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | ✗ | ✓ | ✗ | SIM |  | Accuracy |
| PrefEval | – | 3,000 | 100K | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✗ | ✓ | ✓ | MIX |  | JUDGE, Accuracy |
| MemBench | 65K | 53K | 100K | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | MIX |  | Accuracy, Capacity, Efficiency |
| MemoryBench | 20K | – | – | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | MIX |  | Accuracy, F1 |
| ConvoMem | 300 | 75,335 | 3M | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | SIM |  | Accuracy |

#### Table 4

| Name | #Data | Env | Interact | Resource | Core Abilities | Link | Evaluation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| HotpotQA | 113K | TEXT | QA | REAL | MHOP , STATE | Github | Accuracy, F1 |
| 2WikiMultiHopQA | 193K | TEXT | QA | REAL | MHOP , STATE | Github | Accuracy, F1 |
| MuSiQue | 25K | TEXT | QA | REAL | MHOP , STATE | Github | F1 |
| HLE | 2.5K | TEXT | QA | REAL | MHOP , STATE | Website | Accuracy, RMSE |
| BrowseComp | 1,266 | WEB | QA , GUI | REAL | PLAN , TOOL , MHOP , STATE | Website | Accuracy, PR |
| Mind2Web | 2.35K | WEB | GUI | REAL | GROUND , PLAN , STATE | Website | Accuracy, F1, SR |
| WebArena | 812 | WEB | GUI | SIM | GROUND , PLAN , STATE | Website | SR |
| WebShop | 12.1K | WEB | GUI | MIX | GROUND , PLAN , STATE | Github | Task Score, SR |
| GAIA | 466 | WEB | QA , GUI | REAL | TOOL , MHOP , PLAN , STATE | Website | Accuracy, SR |
| OSWorld | 369 | OS | GUI , MM | REAL | GROUND , PLAN , STATE | Website | SR |
| AppWorld | 750 | APP | API , MT | SIM | TOOL , CODEGEN , PLAN , STATE | Website | SR |
| τ \tau -Bench | 165 | APP | API , MT | SIM | TOOL , PLAN , STATE , DIAL | Github | Passˆ1, Passˆk |
| τ \tau -Bench2 | 2.3K | APP | API , MT | SIM | TOOL , PLAN , STATE , DIAL | Github | Passˆ1, Passˆk |
| HumanEval | 164 | CODE | EXEC | REAL | CODEGEN , DEBUG | Github | Pass@1 |
| SWE-Bench | 2.3K | CODE | EXEC | REAL | PATCH , DEBUG , STATE | Website | RR |
| LoCoBench | 8K | CODE | EXEC | SIM | CODEGEN , PATCH , DEBUG , STATE | Github | Multi-metric |
| LoCoBench-Agent | 8K | CODE | EXEC | SIM | TOOL , PLAN , CODEGEN , PATCH , DEBUG , STATE | Github | Multi-metric |
| PaperBench | 20 | PAPER | EXEC , MT | REAL | TOOL , PLAN , CODEGEN , DEBUG , STATE | Website | Replication Score |
| RECODE-H | 102 | PAPER | EXEC , MT | REAL | CODEGEN , PATCH , DEBUG , DIAL , STATE | Github | Recall, PR |
| ALFRED | 25.7K | ROBOT | ACT , MM | SIM | GROUND , PLAN , STATE | Website | SR, GC |
| ALFWorld | 3.8K | ROBOT | ACT , MT | SIM | PLAN , STATE , GROUND | Website | SR |
| MineDojo | 3.1K | GAME | ACT , MM | MIX | PLAN , STATE , GROUND | Website | SR |
| EgoSchema | 5,031 | VIDEO | QA , MM | REAL | TEMP | Website | Accuracy |
| Video-MME | 2,700 | VIDEO | QA , MM | REAL | TEMP | Website | Accuracy |
| LongVideoBench | 6.7K | VIDEO | QA , MM | REAL | TEMP | Website | Accuracy |
| MT-Mind2Web | 720 | WEB | GUI , MT | REAL | GROUND , PLAN , STATE , DIAL | Github | Accuracy, F1, SR |
| MPR | 10.8k | TEXT | QA | SIM | MHOP , STATE | Github | Accuracy |
| StoryBench | 397 | GAME | MT , ACT | SIM | PLAN , STATE , TEMP | – | Accuracy, LCRR |
| Evo-Memory | ∼ \sim 3,700 | TEXT | QA , MT | MIX | TTL , PLAN , STATE | – | Accuracy, SR |
| LifelongAgentBench | 1,396 | APP , OS | API , MT | SIM | TTL , TOOL , PLAN , STATE | Website | SR |
| OdysseyBench | 602 | APP | GUI , MT | MIX | PLAN , TOOL , STATE , TEMP | Github | PR |

#### Table 5

| Application | Memory Utilization | Works |
| --- | --- | --- |
| Education | Tracks learner progress and simulates knowledge decay to provide personalized pedagogical guidance. | LOOM (Cui et al. , 2025a ) , Agent4Edu (Gao et al. , 2025b ) , WebCoach (Liu et al. , 2025b ) , CAM (Li et al. , 2025d ) , Classroom Simulacra (Xu et al. , 2025b ) , TeachTune (Jin et al. , 2025a ) , EduAgent (Xu et al. , 2024a ) , EvaAI (Lagakis and Demetriadis, 2024 ) , OATutor (Pardos et al. , 2023 ) , MEDCO (Wei et al. , 2024 ) |
| Scientific Research | Synthesizes vast literature and maintains reasoning provenance across multi-stage discovery processes. | IterResearch (Chen et al. , 2025c ) , GAM (Yan et al. , 2025a ) , MirrorMind (Zeng et al. , 2025 ) , AISAC (Bhattacharya and Som, 2025 ) , Lee et al. ( 2024 ) , ChemDFM (Zhao et al. , 2025d ) , AI-coscientist (Gottweis et al. , 2025 ) , SciAgents (Ghafarollahi and Buehler, 2025 ) , Agent Laboratory (Schmidgall et al. , 2025 ) , NovelSeek (Team et al. , 2025 ) |
| Gaming & Simulation | Enables bottom-up skill acquisition and the emergence of complex social dynamics through episodic memories. | Voyager (Wang et al. , 2025c ) , GITM (Zhu et al. , 2023 ) , Generative Agents (Park et al. , 2023 ) , GameGPT (Chen et al. , 2023 ) , M2PA (Zhou et al. , 2025b ) , Jiang et al. ( 2025c ) , WarAgent (Hua et al. , 2023 ) , S3 (Gao et al. , 2023 ) , AvalonBench (Light et al. , 2023 ) , Mosaic (Liu et al. , 2025c ) |
| Robotics | Bridges high-level reasoning with low-level control by maintaining spatial graphs and trajectory summaries. | Memo (Gupta et al. , 2025 ) , MG-Nav (Wang et al. , 2025b ) , JARVIS-1 (Wang et al. , 2024p ) , KARMA (Wang et al. , 2025r ) , VIPeR (Ming et al. , 2025 ) , SAM 2 (Liu et al. , 2025d ) , LRLL (Tziafas and Kasaei, 2024 ) , VideoAgent (Fan et al. , 2024 ) , Kim et al. ( 2023a ) , RAP (Kagaya et al. , 2024 ) , GridMM (Wang et al. , 2023c ) |
| Healthcare | Maintains longitudinal records of physiological trends and emotional states to build user trust and adherence. | TheraMind (Hu et al. , 2025a ) , DAM (Lu and Li, 2025 ) , Mem-PAL (Huang et al. , 2025d ) , ReSurgSAM2 (Liu et al. , 2025d ) , CAR-AD (Li et al. , 2025e ) , AgentMD (Jin et al. , 2025b ) , MedConMA (Wang et al. , 2025k ) , MDAgents (Kim et al. , 2024b ) , MedAgents (Tang et al. , 2024 ) , ChatCAD (Tang et al. , 2025a ) |
| Dialogue Systems | Manages context window constraints and persona consistency to simulate persistent human-like relationships. | A-Mem  (Xu et al. , 2025e ) , MemGPT (Packer et al. , 2023 ) , O-Mem (Wang et al. , 2025i ) , MemoChat (Lu et al. , 2023 ) , Mem0 (Chhikara et al. , 2025 ) , SEAL (Wang et al. , 2025d ) , LiCoMemory (Huang et al. , 2025e ) , Lu and Li ( 2025 ) , Terranova et al. ( 2025 ) , LightMem (Fang et al. , 2025a ) , RGMem (Tian et al. , 2025 ) |
| Workflow Automation | Induces reusable workflow templates and learns tool-usage patterns from successful execution histories. | AWM (Wang et al. , 2025t ) , ToolMem (Xiao et al. , 2025 ) , Synapse (Zheng et al. , 2024 ) , WebArena (Zhou et al. , 2024 ) , Wheeler and Jeunen ( 2025 ) , Wang et al. ( 2025s ) , WALT (Prabhu et al. , 2025 ) , Mobile-agent-v2 (Wang et al. , 2024c ) , AutoAgents (Chen et al. , 2024a ) , SIT-Graph (Li et al. , 2025f ) |
| Software Engineering | Maintains global code context and recalls failure trajectories to improve multi-file debugging and development. | MetaGPT (Hong et al. , 2023 ) , ChatDev (Qian et al. , 2024a ) , SWE-bench (Jimenez et al. , 2025 ) , SWE-Effi (Fan et al. , 2025c ) , TroVE (Wang et al. , 2024o ) , Self-organized agents (Ishibashi and Nishimura, 2024 ) , Openhands (Wang et al. , 2024j ) , Masai (Arora et al. , 2024 ) , DeepCode (Li et al. , 2025m ) |
| Online Streaming & Recommendation | Distills high-throughput multimodal feeds into persistent representations to recognize long-range temporal patterns. | WorldMM (Yeo et al. , 2025b ) , GCAgent (Yeo et al. , 2025a ) , (Xiong et al. , 2025b ) , XMem++ (Bekuzarov et al. , 2023 ) , VideoScan (Li et al. , 2025c ) , Xiong et al. ( 2025b ) , Qian et al. ( 2024b ) , VideoLLM-Online (Chen et al. , 2024c ) , VideoLLM-MoD (Wu et al. , 2024c ) , Di et al. ( 2025 ) |
| Information Search | Transforms static retrieval into active workspaces for synthesizing conflicting reports and tracking search provenance. | AgentFold (Ye et al. , 2025b ) , MemSearcher (Yuan et al. , 2025a ) , MoM (Zhao et al. , 2025a ) , ReSum (Wu et al. , 2025c ) , Memento (Zhou et al. , 2025a ) , MLP Memory (Wei et al. , 2025c ) , MemAgent (Yu et al. , 2025b ) , Wang et al. ( 2025n ) , MemoryLLM (Wang et al. , 2024l ) |
| Finance & Accounting | Maintains strategic consistency across volatile market cycles and balances quantitative signals with qualitative historical precedents. | FinCon (Yu et al. , 2024a ) , FinMem (Yu et al. , 2025e ) , QuantAgent (Wang et al. , 2024g ) , FLAG-Trader (Xiong et al. , 2025a ) , InvestorBench (Li et al. , 2025b ) , TradingAgents (
