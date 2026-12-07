# Observability Week: 2026-11-29

> Collection window: Nov 23–29, 2026. Vendors tracked: 13.
> Run date: 2026-11-29. Week 23 of continuous collection (since June 22, 2026).

---

## Section 1: Weekly Collection Summary

### Items Collected This Week

| Vendor | Headline | Category | Importance | Verified |
|--------|----------|----------|------------|----------|
| Datadog | Named Challenger in 2026 Gartner MQ for SIEM | announcement | 3 | Yes |
| Dash0 | Managed Agents Beta: Investigate | product_release | 3 | No |
| Dash0 | GPU Profiling of NVIDIA CUDA Workloads | product_release | 2 | No |

**Items stored: 3.** Verified: 1 (33%). Unverified: 2 (67%). Importance 4-5 items: 0.

### Items Searched but Not Stored

**Dynatrace (Nov 23-24, 2 blog posts):** Both posts amplify already-stored events. The Nov 23 post covers the Gartner MQ for Observability Platforms result stored week of Nov 17. The Nov 24 post covers the CrowdStrike partnership stored week of Nov 2. No new distinct events. No rows inserted.

**Grafana Labs (Nov 24, security advisories):** A third-party article (techstackups.com) claimed Grafana released versions 13.3.2, 13.2.7, 13.1.11, 13.0.14, and 12.4.16 on Nov 24, citing CVE-2026-107561, CVE-2026-88943, and CVE-2026-88960. The official Grafana security advisories page shows no releases in this window. The GitHub releases feed shows 13.3.1 (Nov 10) as the most recent entry. No official primary source found. Items not stored.

**Other 10 vendors (New Relic, Splunk, Elastic, Honeycomb, Observe Inc, Chronosphere, Riverbed, Coralogix, Cribl, Grafana Labs product releases):** No items found in the Nov 23-29 window matching the collection criteria.

### Data Quality Note

Quiet week. The Gartner MQ wave (observability platforms, pipelines, AIOps) peaked the week of Nov 17. Elastic earnings published Nov 19. Splunk security batch published Nov 18. All are stored from previous weeks. The gap is industry-wide, not a coverage gap.

---

## Section 2: Storyline Check

### Q1: Collection Coverage

```sql
SELECT COUNT(DISTINCT week_start) as weeks_collected,
       MIN(week_start) as since,
       MAX(week_end) as through
FROM observability_news;
```

**Result:** 23 weeks collected. First week: June 22, 2026. Last week through: Nov 29, 2026.

### Q2: Recurring Topics by Vendor and Category (count > 1)

```sql
SELECT vendor_name, category, COUNT(*) as item_count
FROM observability_news
GROUP BY vendor_name, category
HAVING COUNT(*) > 1
ORDER BY item_count DESC, vendor_name;
```

**Top patterns:**

New Relic leads on product_release volume (12 items across 23 weeks), ahead of Dash0 (10) and Grafana Labs (9). These three vendors maintain a consistent cadence of incremental feature releases rather than clustered announcements.

Dynatrace shows equal frequency in market_news (6) and announcement (6), consistent with the company's pattern of responding to Gartner and analyst report cycles. Financial items add another 4.

Datadog announcements (5) are concentrated in Magic Quadrant placements: observability platforms, AIOps, Forrester Wave, observability pipelines, and now SIEM.

Splunk security items (5 product_release, 4 market_news) reflect the ongoing patching cadence under Cisco ownership, including two CVSS 9.9+ events in the tracked period.

Cribl appears across all three categories (announcement, market_news, product_release) at 3 items each, consistent with the company's expansion posture: MQ placements, acquisitions (CardinalOps, Tero, Radiant Security), and product launches (Cribl Detect, Black Hat).

### Q3: High-Importance Verified Items

```sql
SELECT vendor_name, week_start, headline, importance_score, category
FROM observability_news
WHERE importance_score >= 4 AND verified = true
ORDER BY importance_score DESC, week_start DESC;
```

**Result:** 56 verified items at importance 4 or 5.

Importance-5 events cluster around three types: M&A (Dynatrace/Arize $915M, Cribl/CardinalOps), CISA-confirmed CVE events (Splunk KEV addition, CVSS 9.9 RCE), and significant earnings beats (Elastic Q2 FY2026 +23% stock move, Datadog Q2 and Q3 beats).

The last 30 days produced 4 importance-4+ items: Splunk's 139-CVE patch batch with CVSS 9.9 RCE (Nov 18), Cribl's Leader placement in the inaugural Gartner MQ for Observability Pipelines (Nov 17), Dash0's continuous profiling GA (Nov 10), and the Cribl/Tero acquisition (Nov 10).

No importance 4-5 items this week.

---

## Section 3: Bi-Weekly Web Post (Partial Draft — Update #13)

> **Scope:** Update #12 published Nov 25, covering Nov 9-22. Update #13 covers Nov 23-Dec 6. This draft contains Nov 23-29 data only. One verified item at importance 3 qualifies. Hold for Dec 6 collection before publishing.
>
> **Eligible items (Nov 23-29, verified, importance >= 3):** 1
>
> **Ineligible this window:** Dash0 Managed Agents Beta (unverified), Dash0 GPU Profiling (unverified), Grafana security advisories (no official primary source found).

---

### Nov 23-29, 2026: Observability Update

A quiet week across the 13 tracked vendors. No acquisitions, no security advisories with confirmed primary sources, and no earnings reports. The major analyst and earnings cycles from the week of Nov 17 did not produce follow-on activity.

One confirmed item from the Datadog camp.

**Datadog Earns a Challenger Placement in Gartner's SIEM Magic Quadrant**

On November 23, Datadog announced a Challenger placement in the 2026 Gartner Magic Quadrant for Security Information and Event Management. SIEM is a separate Gartner research category from the Observability Platforms MQ; this is the first time Datadog has appeared in it.

The underlying product is Datadog Cloud SIEM. It includes Bits Security Analyst, an AI agent the company says reduces mean time to respond by up to 93% (self-reported, not independently verified). The SOAR component ships with 2,500 pre-built automation actions. Entity risk scoring integrates with Okta, Microsoft Entra, and Google Workspace.

In Gartner's MQ methodology, Challengers score well on ability to execute and below Leaders on completeness of vision. For teams evaluating SIEM consolidation inside an existing Datadog observability deployment, the placement signals Datadog is a supported path, though the full report is behind a Gartner paywall.

The SIEM placement arrived six days after Datadog announced a Leader position in the inaugural Gartner MQ for Observability Pipelines (Nov 17). Two Gartner placements in the same research cycle, across pipeline and SIEM categories, marks Datadog's expansion from observability into the adjacent security operations space.

Source: [Datadog blog, Nov 23](https://www.datadoghq.com/blog/datadog-siem-gartner-magic-quadrant-2026/)

**Two Dash0 Releases Pending Verification**

Dash0 published two feature announcements in this window that do not meet the verification threshold for publication:

Managed Agents Beta, Investigate (Nov 26): an AI agent that reads a failed check query and its traces, correlates spans, logs, deploys, and Kubernetes events, and posts the likely root cause in Slack. A variant called Investigate and Fix also opens a pull request against the owning repository. Usage is metered at a default of 1,000 credits per agent per 30 days. Single primary source only; no independent secondary found.

GPU Profiling for NVIDIA CUDA Workloads (Nov 24): extends Dash0's continuous profiling capability (released GA Nov 10) to CUDA kernels on Kubernetes, adding GPU Kernels and GPU Instructions profile types. GPU Instructions profiling is off by default. Single vendor source; no independent secondary found.

Both items are stored in the database as verified = false. If secondary sources appear before Update #13 publishes, both qualify for inclusion.

---

*Update #13 draft incomplete. Collect Dec 6 data before publishing. Current word count (post body only): ~440 words.*
