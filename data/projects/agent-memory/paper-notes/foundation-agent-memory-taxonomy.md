---
title: "Rethinking Memory Mechanisms of Foundation Agents in the Second Half: A Survey"
method_name: "foundation-agent-memory-taxonomy"
authors: []
year: null
venue: "unknown"
tags: ["memory", "foundation-agent", "survey", "taxonomy", "cognitive-mechanism", "memory-substrate", "memory-subject"]
evidence_level: ar5iv_fulltext
evidence_source: "https://ar5iv.labs.arxiv.org/html/2602.06052"
arxiv_html: "https://ar5iv.labs.arxiv.org/html/2602.06052"
created: 2026-07-03
---

# 论文笔记：Rethinking Memory Mechanisms of Foundation Agents in the Second Half: A Survey

## 元信息
- **标题**: Rethinking Memory Mechanisms of Foundation Agents in the Second Half: A Survey
- **作者**: Wei-Chieh Huang et al. (多机构合作)
- **年份**: 2025 (arXiv: 2602.06052v2)
- **来源**: arXiv
- **证据等级**: ar5iv_fulltext

## 一句话总结
本文提出一个统一的三维分类法（记忆基质、认知机制、记忆主体）来系统性分析基础智能体的记忆机制，并回顾了记忆操作、学习策略、评估指标及应用，指出从“前半段”模型驱动向“后半段”实用驱动转变中记忆的核心作用。

## 核心贡献
1. 提出统一的三维记忆分类体系：**记忆基质**（内部/外部）、**认知机制**（ episodic、semantic、sensory、working、procedural）、**记忆主体**（用户中心/智能体中心）。
2. 系统梳理了单智能体与多智能体系统中的记忆操作（存储、检索、更新、压缩、遗忘等）及路由机制。
3. 归纳了智能体通过prompt、微调、强化学习等方式学习记忆管理策略的进展。
4. 整理了评估记忆效用的基准和指标，并概述了六大开放挑战。

## 问题背景
### 要解决的问题
基础智能体在长期、动态、用户依赖的真实环境中面临**上下文爆炸**，需要持续积累、管理并选择性重用大量信息。当前标准基准（如MMLU、MATH）上模型已超过90%准确率，但在长期交互任务中表现不佳。

### 现有方法的局限
- 多数基准评估协议简化假设，使用短时、孤立任务，缺乏多轮长期交互。
- 现有综述多以任务应用或神经科学类比组织记忆，缺乏对记忆基质和记忆主体的系统刻画。
- 近期工作（如Hu et al. 2025d）虽从形式、功能和时序组织，但主要聚焦智能体中心任务，忽视用户侧设计。

### 本文的动机
填补从系统设计角度分析智能体记忆的空白，连接记忆与系统级设计选择，以支持在复杂环境中部署自主智能体。

## 方法详解
本文为综述，核心是提出一个统一分类法（图2），围绕三个维度：
- **Memory Substrate（记忆基质）**: 分为**内部记忆**（模型权重、KV缓存等）和**外部记忆**（向量数据库、文件系统等）。
- **Cognitive Mechanism（认知机制）**: 包括**感觉记忆**（短暂缓存感知输入）、**工作记忆**（在线维持有限信息）、**情景记忆**（记录特定经历）、**语义记忆**（概念和事实知识）、**程序记忆**（技能和动作模式）。表1给出了五类记忆的功能角色与实现示例。
- **Memory Subject（记忆主体）**: **用户中心**（个性化、偏好跟踪）vs **智能体中心**（任务专用、工具使用）。

此外，论文还分析了：
- **记忆操作机制**（图6）：单智能体系统中的存储与索引、加载与检索、更新与刷新、压缩与摘要、遗忘与保留；多智能体系统中的内存架构定义、路由协议、隔离与冲突解决。
- **学习策略**（图7）：通过prompt、微调、强化学习逐步提升记忆决策。
- **评估指标**（表2）：包括基于准确度、相似度和LLM评判的指标。
- **应用领域**（图8、表5）：教育、科研、游戏、机器人、医疗、对话、工作流自动化、软件工程等。

## 关键公式
本文为综述，未提出新的数学公式。但在讨论工作记忆时提到“容量约束”等概念，未给出具体公式。

## 关键图表
- **图1**: 基础智能体记忆框架时间线，按基质和主体分类。
  ![Figure 1](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x1.png)
- **图2**: 基础智能体记忆分类法，展示三个维度。
  ![Figure 2](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x2.png)
- **图3**: 2023-2025年记忆相关论文累积趋势。
  ![Figure 3](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x3.png)
- **图6**: 记忆系统操作机制（单智能体和多智能体）。
  ![Figure 6](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x5.png)
- **图7**: 学习策略概览。
  ![Figure 7](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x6.png)
- **表1**: 五类认知记忆系统映射。
  ![Table 1](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x4.png)
- **表2**: 评估指标。
  ![Table 2](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/Icons/Octicons-mark-github.png)
- **图8**: 应用领域。
  ![Figure 8](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x7.png)
- **图9**: 未来方向与挑战。
  ![Figure 9](https://ar5iv.labs.arxiv.org/html/2602.06052/assets/x8.png)

## 实验结果
本文为综述，无原始实验。但论文整理了众多评估记忆效用的基准和指标：
- **用户中心基准**（表3）：MSC、DuLeMon、MemoryBank、LongMemEval等，评价指标包括Perplexity、F1、Recall@K、JUDGE等。
- **智能体中心任务基准**（表4）：HotpotQA、WebArena、SWE-Bench、ALFRED等，评价指标包括Accuracy、Success Rate、Pass@K等。
- 论文指出当前基准缺乏长期动态交互评估，呼吁设计更真实的评估环境。

## 批判性思考
### 优点
- 三维分类法全面且系统，覆盖了记忆的表示、功能和目标，有助于统一理解不同工作。
- 考虑了单智能体和多智能体的不同操作，以及学习策略的演进，实用性强。
- 整理了丰富的应用场景和评估基准，为研究者提供参考。

### 局限性
- 分类法的边界可能模糊（如工作记忆和感觉记忆的区分在实现中可能重叠）。
- 综述覆盖论文多但未深入每个方法的细节，部分分类可能不够精确。
- 未对记忆效率、可扩展性等实际部署问题进行定量分析。

### 潜在改进方向
- 可增补记忆效率（如KV缓存压缩）的量化比较。
- 可进一步细化跨模态记忆的分类。
- 可结合具体应用给出设计选择指南。

### 可复现性评估
论文提供了大量参考文献和开源资源链接（如Awesome-Agent-Memory），但作为综述，无实验可复现。分类框架可被后续研究直接采用。

## 关联概念
- [[基础智能体]] (Foundation Agent)
- [[认知记忆模型]] (Cognitive Memory Model)
- [[情景记忆]] (Episodic Memory)
- [[语义记忆]] (Semantic Memory)
- [[工作记忆]] (Working Memory)
- [[程序记忆]] (Procedural Memory)
- [[记忆检索与RAG]] (Memory Retrieval & RAG)
- [[记忆整合]] (Memory Consolidation)
- [[多智能体系统]] (Multi-Agent System)

## 速查卡片
- **问题**: 智能体如何在长期交互中管理记忆？
- **解法**: 三维分类法指导记忆系统设计：基质（内部/外部）、认知机制（5类）、主体（用户/智能体）。
- **关键操作**: 存储、检索、更新、压缩、遗忘；多智能体需路由协议。
- **学习策略**: prompt > 微调 > RL。
- **评估**: 准确度/相似度/LLM评判指标；推荐长期动态基准。

## 证据范围
- **使用证据**: ar5iv_fulltext (arXiv HTML全文)，包含摘要、引言、背景、分类方法、图表等。
- **可能遗漏**: 由于文本截断，部分细节（如具体方法实现、实验数字）可能未覆盖。但关键框架、图表和结论已包含。
