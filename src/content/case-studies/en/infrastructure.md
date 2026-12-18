---
title: Three-node Docker Swarm infrastructure
summary: Core deployment of a multi-tenant SaaS platform on a three-node Docker Swarm cluster: Traefik, PostgreSQL, MinIO, and GitLab CI. The story: deciding which applications go through PgBouncer after the first rollout crashed a production application.
order: 2
---

I designed the deployment and core configuration of a multi-tenant SaaS platform on a three-node Docker Swarm cluster: routing, database, object storage, and CI/CD. In a team of three, my role is backend and platform, with some DevOps work. The main story is how I decided which applications go through PgBouncer and which do not.

## Architecture

[Text pending: architecture diagram]

Traefik forwards traffic to the applications and reads its routing configuration from Redis. Applications store files in MinIO and reach PostgreSQL through two paths: directly, or through PgBouncer for the applications that need pooling. One observability stack watches every service.

## PgBouncer: choosing which applications go through the pooler

In early June 2026 I put PgBouncer in front of PostgreSQL for the Swarm stack, using transaction pooling. That mode returns a connection to the pool after every transaction, so the prepared statements PDO uses by default can disappear halfway through. In production an application crashed because of this, and a day after the rollout I pointed the production containers straight back at the database.

PgBouncer was then moved to its own stack for the applications that do need pooling, so they still fit the existing infrastructure. Those applications needed two changes on the application side: emulated prepared statements and a Laravel compatibility package. Migrations still go through the direct path to the database.

The alternative was to point those applications at PgBouncer in a pooling mode other than transaction. That is possible, but not every application is heavy on connections, so I kept the direct path for those that don't need pooling and limited the compatibility cost to those that do.

Afterwards I tuned the connection limits and pool timeouts step by step, then added an exporter, a client-queue alert, and a peak-hours dashboard.

## Traefik, MinIO, and CI/CD

**Traefik.** Traefik handles routing and TLS in front of every service, with a Cloudflare integration. Several services need wildcard subdomains and dynamic domains, so the routing configuration lives in Redis as a Traefik provider instead of static files. Domains can be added or changed without touching a configuration file. That real-time sync requires key notifications to be enabled in Redis.

**MinIO.** MinIO provides S3-compatible object storage for application files. My part: the service on Swarm, the documentation, and fixes to TLS and to the server and browser URL settings, including the protocol header from the proxy, so file links are correct behind Traefik. The console is exposed on a separate port, not through Traefik routing.

**CI/CD.** GitLab CI validates the configuration on every branch except main and deploys over SSH from main. A teammate built the first version. I improved it: a configuration validation stage, and I removed a merge request rule that left pipelines stuck on a single runner.

**Observability.** I built the connected log, metric, and trace stack on top of a basic Prometheus and Grafana foundation from a teammate. That story has [its own case study](/case-studies/observability).

## Limits

- Observability is installed on this main three-node cluster, not on other servers.
- High-availability configuration exists only as a blueprint and initial playbooks in a lab environment. The effect of pooler failover on outage length has not been measured.
- The PgBouncer decision rests on a production crash and capacity limits, not a benchmark. I have no before and after numbers, so I do not claim any.

## RDM hosting

Hosting operations for Rapor Digital Madrasah, a free government application. A teammate developed the management panel. My part: Ansible provisioning, a become plugin for sudo-rs, and scheduled MinIO backups that extend the panel's tenant backup.
