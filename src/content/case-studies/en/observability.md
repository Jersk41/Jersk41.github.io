---
title: Observability Stack for Services on Docker Swarm
summary: Connected metrics, logs, and traces for several applications on a three-node Swarm cluster, bringing time from symptom to fix to typically 10 to 30 minutes. The main obstacle was OpenTelemetry delta metrics that Prometheus dropped without any error.
order: 1
---

**Context.** A multi-tenant SaaS platform runs as several application stacks on a three-node Docker Swarm cluster. Production errors were usually discovered through user reports, and tracing them depended on one person who knew the infrastructure.

**Problem.** Metrics, logs, and traces were not connected. From an error spike there was no direct path to the log that explained it, so diagnosis was slow and hard to delegate.

**My role.** I built the connected log, metric, and trace stack on top of a basic Prometheus and Grafana foundation from a teammate.

**Approach.**

- One shared stack (Grafana, Prometheus, Loki, Tempo) used by every application. Grafana Alloy collects container logs and OTLP metrics and traces from the applications, while Prometheus scrapes Traefik and the infrastructure exporters directly.
- Consistent service identity through OpenTelemetry resource attributes (namespace, service name, instance, environment), so one service can be followed across metrics and logs. Metadata is discovered from Swarm automatically.
- Dashboards that link from a metric to the relevant logs.
- Latency alerts based on the ratio of P95 to the median per service, so thresholds do not need manual tuning for each service.

**Result.** Time from symptom to fix is typically 10 to 30 minutes. Frontend team members can trace errors and deploy fixes on their own, without waiting for the infrastructure side.

**Technical challenge.** Applications send OpenTelemetry metrics as deltas, while Prometheus only accepts cumulative values, so those metrics were dropped without any error. A conversion step was added to the Alloy pipeline and validated in staging before reaching production.

**Limits.**

- Observability is installed on this three-node cluster, not on other servers.
- Linking from logs to traces currently goes through a manually filtered trace_id, not at the datasource level.

**Stack.** Grafana, Prometheus, Loki, Grafana Alloy, Tempo, OpenTelemetry, Docker Swarm.
