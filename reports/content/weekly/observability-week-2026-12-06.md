# Observability Week: 2026-12-06

> Collection window: Nov 30 to Dec 6, 2026. Vendors tracked: 13.
> Run date: 2026-12-07 (scheduler fired one day late; manual override executed). Week 24 of continuous collection (since June 22, 2026).

---

## Section 1: Weekly Collection Summary

### Items Collected This Week

| Vendor | Headline | Category | Importance | Verified |
|--------|----------|----------|------------|----------|
| Splunk | Cisco and AWS Launch Splunk SecOps on AWS in Beta Preview | product_release | 4 | Yes |
| Dynatrace | Dynatrace Named 2026 AWS Technology Partner of the Year for North America, Introduces Bluebox in AWS Marketplace | announcement | 3 | Yes |
| Dynatrace | Dynatrace Appoints Brian Mulroy as CFO, Replacing Retiring James Benson | market_news | 2 | Yes |
| Datadog | Datadog Named a Leader in the 2026 Gartner Magic Quadrant for Cloud and AI Financial Management Tools | announcement | 3 | Yes |
| New Relic | New Relic Autopilot Gains Agent-to-Agent Integration with AWS DevOps Agent in Public Preview | product_release | 3 | Yes |
| New Relic | New Relic Launches Observability for SAP Cloud Edition Generally Available on AWS Marketplace | product_release | 3 | Yes |
| Honeycomb | Honeycomb Launches Goal Agents and Personal AI SRE Agents in General Availability | product_release | 3 | Yes |
| Dash0 | Dash0 Ships Linux Host Auto-Instrumentation, Guided SLO Builder, and Ephemeral Dashboards | product_release | 2 | No |

**Items stored: 8.** Verified: 7 (87.5%). Unverified: 1 (12.5%). Importance 4-5 items: 1 (Splunk SecOps, importance 4, verified).

### Items Searched but Not Stored

**Grafana Labs:** AWS re:Invent sessions confirmed (Boston team presented Dec 4). No product announcements found in the collection window. No rows inserted.

**Elastic:** No announcements in the collection window. Nightshift AI SRE Agent published Oct 8, 2026; native Prometheus ingestion published April 2026. Both outside the window.

**Coralogix:** A re:Invent partner page referenced the $200M Series F. That round closed June 3, 2026. No new December announcements found.

**Observe Inc:** No announcements found in the collection window.

**Chronosphere (Cortex XCOR):** Cortex XCOR Command Center published Oct 1, 2026. No new December items found.

**Riverbed:** No announcements found in the collection window.

**Cribl:** No new items. Tero acquisition and Gartner MQ Leader placements from Nov 10 and Nov 17 stored in prior weeks.

### Data Quality Note

AWS re:Invent 2026 (November 30 to December 4, Las Vegas) drove the majority of this week's announcements. Five of the eight stored items were announced at or directly tied to the event: the Cisco and AWS Splunk SecOps beta, the New Relic A2A and SAP items, and the Dynatrace partner award. The Datadog FinOps MQ and Honeycomb GA published December 1 without re:Invent attribution but fall within the collection window.

Dash0's three changelog items (Linux host auto-instrumentation, guided SLO builder, ephemeral dashboards) are stored unverified at importance 2. The changelog URL is the single accessible source; no independent secondary found.

---

## Section 2: Storyline Check

### Q1: Collection Coverage

```sql
SELECT COUNT(DISTINCT week_start) AS total_weeks,
       MIN(week_start) AS earliest_week,
       MAX(week_end) AS latest_week_end
FROM observability_news;
```

**Result:** 24 weeks collected. First week starts June 22, 2026. Latest week ends December 6, 2026.

### Q2: Recurring Topics by Vendor and Category (since September 1, 2026)

```sql
SELECT vendor_name, category, COUNT(*) AS story_count
FROM observability_news
WHERE week_start >= '2026-09-01'
GROUP BY vendor_name, category
HAVING COUNT(*) > 1
ORDER BY story_count DESC, vendor_name;
```

**Result: 19 vendor-category pairs with more than one item since September 1.**

Dash0 leads product_release volume with 10 items since September 1, the highest rate among tracked vendors. The count reflects Dash0's changelog-driven release model: incremental features shipped weekly rather than bundled at events. New Relic follows at 8 product_release items, boosted this week by two separate re:Invent press releases. Grafana Labs sits at 6, alternating between ObservabilityCON clusters and steady minor releases.

Datadog now has 4 announcements since September, all analyst or Gartner placements: AIOps, Observability Platforms, Observability Pipelines, SIEM, and Cloud and AI Financial Management Tools. Five placements in one quarter across distinct research categories.

Honeycomb reaches 3 product_release items since September, adding this week's Goal Agents GA to two earlier items. Dynatrace shows 3 market_news items and 3 announcements since September, consistent with the company's cycle of responding to analyst report releases; the CFO appointment this week adds to the market_news count.

Splunk's 4 product_release items since September include both .conf26 announcements and this week's SecOps beta. It is the first Splunk product_release since the November 15 CVE patch batch.

### Q3: Highest-Importance Verified Items

```sql
SELECT vendor_name, headline, importance_score, week_start
FROM observability_news
WHERE importance_score >= 4 AND verified = TRUE
ORDER BY importance_score DESC, week_start DESC
LIMIT 10;
```

**Result: top 10 entries are all importance-5 items.**

The last importance-5 item was Datadog's Q3 2026 earnings and Scout 1.0 launch (week of November 1). Before that: the Dynatrace AIOps Forrester Wave Leader placement (Oct 25), two Splunk critical CVE events (Oct 18 and Nov 15), and the Grafana ObservabilityCON cluster (Oct 18).

This week's Splunk SecOps on AWS beta scores importance 4: a joint Cisco and AWS announcement at a major industry event with AWS Marketplace availability and enterprise security scope. Beta status keeps the score below 5; general availability would likely move it higher.

The importance-5 tier has been quiet since early November. No M&A events, no CISA KEV additions, and no earnings reports in the six weeks since. The next likely importance-5 candidates are Q4 earnings from Datadog and Dynatrace, expected in February 2027.

---

## Section 3: Bi-Weekly Web Post (Update #13)

> **Coverage:** November 23 to December 6, 2026 (2 weeks).
> **Previous post:** Update #12 published November 25, covering November 9 to 22.
> **Already published on mbojko.com (not repeated below):** Gartner MQ Observability Pipelines Leaders, Cribl/Tero acquisition, Dash0 continuous profiling GA, New Relic Autopilot K8s, Elastic Q2 FY27, Honeycomb growth milestones, Dynatrace Google Cloud, Splunk SOAR/Enterprise advisories, Datadog/Dynatrace earnings, Forrester Wave AIOps, Honeycomb AI SRE early access, New Relic GitHub Copilot, Dynatrace/CrowdStrike, Splunk 9.9 patches, Grafana 13.3, Dash0 Session Replay, New Relic board chair.
> **Eligible items (verified, importance >= 3):** 7
> **Ineligible:** Dynatrace CFO appointment (importance 2, verified); Dash0 changelog items (unverified).
> **Word count (post body):** ~490 words.

---

### Observability Weekly: November 23 to December 6, 2026

The two weeks covered here produced seven confirmed stories. Five landed on a single day, December 1, most tied to AWS re:Invent 2026 (November 30 to December 4, Las Vegas). The pattern holds from recent quarters: AWS events compress vendor announcement windows into one or two days.

**Datadog enters the SIEM market via Gartner recognition (Nov 23)**

Datadog received a Challenger placement in the 2026 Gartner Magic Quadrant for Security Information and Event Management. SIEM is a separate Gartner research track from Observability Platforms. The underlying product is Datadog Cloud SIEM. The company says Bits Security Analyst, its AI-driven analysis agent, reduces mean time to respond by up to 93% (self-reported). The SIEM MQ placement came six days after the Datadog Observability Pipelines MQ Leader result, extending its presence into adjacent security operations.

Source: [Datadog blog, Nov 23](https://www.datadoghq.com/blog/datadog-siem-gartner-magic-quadrant-2026/)

**Cisco and AWS open a Splunk SecOps on AWS beta (Nov 30, re:Invent)**

Cisco and AWS announced a joint beta of Splunk SecOps on AWS at re:Invent. The offering integrates Splunk SIEM and SOAR directly in AWS environments and is listed on AWS Marketplace. It targets agentic security operations workflows. No pricing announced; access is by application.

Sources: [Cisco newsroom, Nov 30](https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m11/cisco-launches-security-operations-solution-with-aws-for-the-agentic-era.html), [Splunk blog, Nov 30](https://www.splunk.com/en_us/blog/security/meet-splunk-secops-on-aws.html)

**New Relic releases two products at re:Invent (Dec 1)**

New Relic announced two separate products on December 1. The first is public preview of agent-to-agent (A2A) integration between New Relic Autopilot and AWS DevOps Agent, enabling automated incident response workflows that draw on New Relic observability data to trigger AWS-side automation. The second is general availability of Observability for SAP Cloud Edition on AWS Marketplace, targeting SAP workloads on AWS.

Sources: [New Relic press release (A2A)](https://newrelic.com/press-release/20261201), [New Relic press release (SAP)](https://newrelic.com/press-release/20261201-0)

**Honeycomb: Goal Agents and Personal AI SRE Agents now generally available (Dec 1)**

Honeycomb moved Goal Agents and Personal AI SRE Agents to general availability. Goal Agents monitor platform health against user-defined reliability goals and investigate deviations. Personal AI SRE Agents operate as individual automated reliability analysts within Honeycomb. Both were in early access since November 3. The GA release removes access restrictions.

Sources: [PR Newswire, Dec 1](https://www.prnewswire.com/news-releases/honeycombs-ai-sre-agents-now-generally-available-302953115.html), [Honeycomb blog, Dec 1](https://www.honeycomb.io/blog/agents-findings-goal-agents-keep-honeycomb-healthy)

**Dynatrace: AWS Partner of the Year for North America, Bluebox in Marketplace (Dec 1, re:Invent)**

Dynatrace received the 2026 AWS Technology Partner of the Year award for North America at re:Invent. The company simultaneously launched Bluebox, an AI observability offering, in AWS Marketplace. No pricing or technical specification published for Bluebox beyond the press release.

Source: [Dynatrace press release, Dec 1](https://www.dynatrace.com/news/press-release/dynatrace-named-2026-aws-technology-partner-of-the-year-for-north-america/)

**Datadog named Leader in Gartner MQ for Cloud and AI Financial Management Tools (Dec 1)**

Datadog received a Leader placement in the 2026 Gartner Magic Quadrant for Cloud and AI Financial Management Tools, a FinOps research category. This marks the fifth Gartner MQ or Forrester Wave placement for Datadog in Q4 2026, across observability, AIOps, security information, observability pipelines, and FinOps.

Source: [Datadog newsroom, Dec 1](https://www.datadoghq.com/newsroom/press-releases/datadog-named-a-leader-in-the-2026-gartner-magic-quadrant-for-cloud-and-ai-financial-management-tools/)

---

*Update #13. Next update covers December 7 to 20. Items not meeting the importance-3 verified threshold: Dynatrace CFO appointment (importance 2, verified); Dash0 Linux host instrumentation batch (single source, unverified).*
