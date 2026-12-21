# Foundry & AI 2027 — Recherche-Notiz

**Stand:** 20. Dezember 2026  
**Ziel:** Den Contoso-Expo-Booth, die Demos und die 2027-Entscheidungen auf einer gemeinsamen Faktenbasis halten.  
**Grenzen:** Q1-2027-Angaben sind Schätzungen; Preview-/GA-Status können sich ändern. Berichte zu Maia 300, GPT-6-Astra-Limited-Access und Agent-Registry-Zahlen sind als Bericht markiert.

## Kurzfassung

- **2027 ist ein Betriebsjahr:** Evaluation, kontinuierliche Verbesserung, Kosten, Governance und der Übergang von Preview in den Produktlebenzyklus werden wichtiger als die nächste Einzelfunktion.
- **Zwei harte Termine:** Classic Agents v1 endet am **31.03.2027**; Prompt Flow in Foundry und Azure Machine Learning endet am **20.04.2027**. Beides ist ein Support-/Migrationstermin.
- **Viele Reifegrade:** Voice, Browser, BYO Weights, LoRA, AKS und Programmed Training sind Preview; Document Intelligence-Features sind für Q1 2027 als GA geplant.
- **Modell- und Infrastrukturwahl wird breiter:** Managed Compute, BYO Weights, LoRA, eigene Cluster/Residenz und Modell-Routing gehören zusammen gedacht.

## Harte Termine

| Datum | Was | Konsequenz |
|---|---|---|
| 31.03.2027 | Agents (classic) v1 / Threads & Runs | Auf Agents v2 oder die Responses API migrieren; neue Builds direkt v2/Responses nutzen. |
| 20.04.2027 | Prompt Flow in Foundry und Azure Machine Learning | Auf Microsoft Agent Framework migrieren; Prompt Flow ist für Neuentwicklung nicht mehr empfohlen. Runtime-/Container-Updates enden. |
| Q1 2027 (geschätzt) | Unified prebuilt, agentic mode, Advanced Contextualization, synchrones Read & Layout, Signature detection | Aktuellen GA-/Preview-Status im Doc prüfen; Q1 ist eine Schätzung. |
| 2027 (Bericht) | Maia 300-Ausrollung, GPT-6-Astra-Limited-Access | Roadmap-Input, nicht als bestätigte Produktvorgabe behandeln. |

**Quellen:**  
- [What’s new in Foundry Agent Service (classic)](https://learn.microsoft.com/azure/foundry-classic/agents/whats-new) — Retirement 31.03.2027.  
- [Migrate from Prompt Flow to Microsoft Agent Framework](https://learn.microsoft.com/en-us/azure/machine-learning/prompt-flow/migrate-prompt-flow-to-agent-framework?view=azureml-api-2) — Retirement 20.04.2027.  
- [Trusted agents need trusted content: Document Intelligence / Content Understanding](https://devblogs.microsoft.com/foundry/trusted-agents-need-trusted-content-whats-new-in-azure-document-intelligence-and-content-understanding/) — Q1-2027-Schätzungen.

## Ignite 2026: GA / Preview

### Continuous Improvement
- **GA:** Insights (Produktions-Traces/Finding), Multi-Turn-Evaluation.
- **Preview:** Human Annotation, Rubrik-Evaluatoren (Quality/Safety/Task-Level), Agent Optimizer mit Insights-Connection, Skill-Optimierung, Cost-Optimierung, Microsoft-Decision-1 als Judge.
- Agent Optimizer selbst ist seit Oktober 2026 GA; der neue Pfad Insights→Optimizer bleibt Preview.
- Der Optimizer ändert keine Produktion automatisch; Kandidaten werden gegen die Baseline getestet und freigegeben.

### Agents / Agent Service
- **GA:** Voice agents, externe Agenten-Registrierung, Hosted-Agent-Egress-Controls, A2A.
- **Preview:** Autonome Agenten, Browser-Automation-Erweiterungen, Foundry on AKS (Limited Preview).
- Voice agents sind vollständige Agent-Service-Workloads; Agent-zu-Agent über A2A; externe Agenten werden registriert, aber nicht von Foundry gehostet/ausgeführt.

### Models / Infrastruktur
- **GA:** Microsoft-Decision-1.1, Managed Compute für Open Models.
- **Preview:** Model Router Auto, MAI-Image-Modelle, MAI-Code-2-Flash, fal-Video-Modelle, Baseten, Programmed Training, BYO Weights, LoRA-Adapter.
- Foundry Models: 10.000+ Modelle, ca. 50 neue pro Monat; Managed Compute vs. Serverless je nach Modell/Anforderung.

### Enterprise Context / IQ
- **GA:** Microsoft IQ, Foundry IQ mit SharePoint-Knowledge-Source.
- **Preview:** Knowledge Graphs, Microsoft-Retriever-1.
- Foundry IQ Serverless ist im Dezember 2026 GA (usage-based, ohne reservierte Kapazität, mit monatlichen Gratis-Allowancen).

### Governance / Cost / Betrieb
- **Preview:** Fleet, Operations, Cost Controls.
- **Private Preview:** Guardrails mit Custom Rules.
- Agent 365 als Plattform für Observability/Governance; Agent-Identität und Richtlinien werden Teil des Designs.

### Developer Tools
- **GA:** Foundry Dev Pack, Foundry CLI (`azd ai`), Agent Framework 1.0 (seit 3.04.2026).
- **Migration:** Prompt Flow → Agent Framework; Agents v1 → Agents v2/Responses API.

## 2027: Was dazu kommt

- **Dokumente & Bilder:** Di vereinigte Document Intelligence/Content-Understanding-Überführung ist im Aufbau; agentic mode, Advanced Contextualization, synchrones Read/Layout und Signature detection sind für Q1 2027 als GA geplant. GPT-image-2.6 Flare/Sunburst und GPT-6.3 Astra sind Dezember 2026 gestartet.
- **Offene Gewichte & eigene Infrastruktur:** Managed Compute ist GA für Open Models; BYO Weights, LoRA-Adapter und Foundry on AKS sind Preview. Residenz, Kosten und Latenz werden zu ersten Entscheidungen.
- **Agenten im Betrieb:** Voice, Browser und Agent-zu-Agent erweitern die Aktionsoberfläche; Fleet/Operations, Cost Controls, Agent-Identität und Guardrails werden wichtiger.
- **Daten, Kontext & Governance:** Foundry IQ/Microsoft IQ, Knowledge Graphs und Retriever-1 verbinden Agenten mit organisiertem Kontext; Governance verschiebt sich zu Identität, Policy und Lebenszyklus.
- **Training:** Programmed Training (Public Preview) erlaubt eigene Python-/RL-Loops, während Foundry die GPU-Compute verwaltet.
- **2027 als Betriebsjahr:** Die entscheidende Frage ist, wie gut Agenten evaluiert, gekosten, gesteuert und migriert werden.

## Booth-Konsequenzen

- **Trace-first:** Die Bühne zeigt Tool-Schritte und Antworten; das ist der direkte Einstieg in Evaluation und Debugging.
- **2027-Linse:** Jede Demo sollte die Fragen „Wie messen? Wie kosten? Wie kontrollierbar?“ mitführen.
- **Migration sichtbar machen:** Agents v1/Prompt Flow sind historisch; neue Builds gehören zu Agents v2/Responses und Agent Framework.
- **Design als Kommunikation:** Dark/Light/Retro/Paper machen den Booth für Tisch, Lehrhaus und Screenshot passend.
- **Interaktion:** Stationen, Filter, Detailfaltungen und Theme-Switcher reduzieren die Erklärungslast am Stand.

## Quellen

- [What’s new in Microsoft Foundry | Ignite 2026](https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-ignite-2026/)
- [Agents in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
- [Overview of Microsoft Foundry Models](https://learn.microsoft.com/en-us/azure/foundry/concepts/foundry-models-overview)
- [What’s new in Foundry Agent Service (classic)](https://learn.microsoft.com/azure/foundry-classic/agents/whats-new)
- [Migrate from Prompt Flow to Microsoft Agent Framework](https://learn.microsoft.com/en-us/azure/machine-learning/prompt-flow/migrate-prompt-flow-to-agent-framework?view=azureml-api-2)
- [Trusted agents need trusted content: Document Intelligence / Content Understanding](https://devblogs.microsoft.com/foundry/trusted-agents-need-trusted-content-whats-new-in-azure-document-intelligence-and-content-understanding/)
- [Tech Hub AI Timeline](https://tech.hub.ms/ai/timeline?kinds=announced,preview,ga,launch,release&future=show)
- [Microsoft FY2027 Q1 Earnings](https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1)
- [Model Router](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/model-router-agents)
- [Agent Optimizer](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/agent-optimizer-overview)
- [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/)

## Methode

Die Notiz basiert auf Ignite-2026-What’s-New, Microsoft-Learn-Docs, dem Document-Intelligence-Blog, der Tech-Hub-Timeline und den Microsoft-Gewinnunterlagen. Statusbezeichnungen sind so übernommen, wie sie in den Quellen stehen. Q1-2027-Angaben sind Schätzungen. Maia 300, GPT-6-Astra-Limited-Access und Agent-Registry-Zahlen werden als Berichte markiert. Die Auswahl ist auf den Booth und die wichtigsten 2027-Entscheidungen zugeschnitten, nicht als vollständiges Modellkatalog-Archiv. Für die verbindliche aktuelle Spezifikation gilt immer der jeweils aktuelle Microsoft-Learn-Artikel.