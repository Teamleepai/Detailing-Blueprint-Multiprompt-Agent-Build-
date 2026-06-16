# Project: Ariel Automation Working Directory

_Last updated: 2026-05-12_

## What this directory is
The day-to-day working folder for Ariel Automation sales + delivery materials. Holds:
- Pre-call briefs for booked discovery meetings
- MSAs and implementation decks for active deals
- Brand assets (`ariel-playbook/`)
- Lead-gen automation (`leadgen/` — storm-chase Python tool)
- Conversion scripts (`md_to_docx.py`, `gdocs_upload.py`, etc.)
- Positioning/strategy docs (competitive, customer journey, prompts)

Not a software product — a working folder. Treat .md and .docx outputs as deliverables.

## The agency
- **Name:** Ariel Automation
- **Location:** Manchester, UK
- **Team:** 5 people
- **Service:** AI automation for home-services owner-operators
- **ICP:** Home-services owners (roofing, HVAC, exteriors); pain-first scripts named after Aaron and Alec
- **Pricing model:** Value-first, pay-per-usage; free pilot → flat fee priced against proven leak in Phase 2

## Active deals (as of 2026-05-12)
From auto-memory:
- **AFC Exteriors** — Pablo is DM (not Rakel). Follow-up Tue 2026-05-05 11am Central. Competitive set: JobNimbus + Claude.
- **CG Remodeling and Roofing** — Tyler Gabriel (owner). MSA drafted 2026-05-08 with 14-day free trial → optional 30-day extension → post-trial negotiation.

From files in this directory (need user confirmation on status):
- **PrecisionAir** — Implementation Deck (PDF+PPTX), MSA (DOCX+PDF), Pre-Call Plan with Bruce — looks like an active or recently-closed HVAC deal
- **Linli HVAC** — pre-call brief exists
- **Masterfire** — pre-call brief exists (37KB, sizable)

## Lead-gen tool
- Lives at `leadgen/`
- Pulls SPC (storm prediction center) + Google Places + Claude review tagging
- Output: VA call sheet for storm-hit roofers

## Reference docs in this directory
- `competitive_positioning.md` — how Ariel positions vs JobNimbus etc.
- `roofing_customer_journey.md` — ICP customer journey map
- `god_mode_prospect_prompt.md` — prospecting prompt asset

## Naming conventions observed
- Pre-call briefs: `{prospect}_precall_brief.md` (or `_PreCallPlan` for some)
- MSAs: `{Prospect}_MSA_ArielAutomation.{docx,pdf}`
- Decks: `{Prospect}_Implementation_Deck.{pptx,pdf}`
