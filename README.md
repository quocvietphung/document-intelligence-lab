# Document Intelligence Lab

**An open-source, provider-neutral Document AI portfolio project.** Its primary demo turns ten prepared business PDFs into structured data and page-grounded answers, then exposes measured data/AI operations and a compact AI-103 capability lab. Azure is optional; the complete default path runs locally with Docker.

> Research support only. Results are not legal, financial, investment, payment, valuation, compliance or ESG certification decisions.

## The three-screen product story

| Screen | What a recruiter can verify |
| --- | --- |
| **Dashboard** | Run one of **10 curated PDFs**, inspect extracted fields/tables and source pages, see the active Document Intelligence/Nova/search providers, and ask Nova a grounded question. |
| **Data & AI Control Tower** | Inspect real ETL step latency, Bronze → Silver → Gold row flow, data-quality checks, RAG/citation observations and explicitly configured—not invented—cost data. |
| **AI-103 Lab** | Explore **18 capability groups** with separate local and Azure status. `Azure-ready` never means `Azure-verified`. |

The recruiter-facing navigation deliberately contains only these three entries. Experimental adapters, benchmarks and manual correction tools remain in the codebase, but do not compete with the main demo.

## AI concepts used here

- **Document Intelligence:** software that reads document text, layout and tables and returns structured observations. It does not establish that a document is genuine or correct.
- **OCR (optical character recognition):** conversion of pixels into text. An OCR value can be plausible and still differ from the original PDF.
- **Embedding:** a numeric representation used to retrieve semantically related evidence. Similarity is relevance, not factual accuracy.
- **Hybrid search:** lexical retrieval (BM25-style term matching) combined with vector retrieval. The project keeps source page IDs so retrieved evidence can be inspected.
- **RAG (retrieval-augmented generation):** retrieve authorized evidence first, then ask a language model to answer only from that evidence.
- **Grounding and citation:** connecting a claim to a saved document/page. A citation helps inspection; it is not proof that OCR or interpretation is correct.
- **Nova:** the project's evidence assistant. It uses local Ollama by default and can use Azure OpenAI when explicitly configured.
- **Data & AI Control Tower:** an operational view of data lineage, quality, latency, retrieval and model observations—not an autonomous decision system.
- **AI-103 Lab:** a learning and verification surface aligned to Microsoft AI-103 capability groups; it distinguishes local-real, deterministic, mocked/configured and live-Azure results.

## What is new

- **Focused Dashboard:** one product story—choose a prepared PDF, run extraction, inspect evidence and ask Nova. The old multi-section research navigation is no longer the portfolio entry point.
- **Ten prepared samples:** five authored construction documents, four invoice examples and one insurance-wording example are available from the Dashboard.
- **Data & AI Control Tower:** charts for step latency, the Bronze → Silver → Gold row flow, data-quality checks, RAG and citation accuracy, configured cost and valid observations per model. Simulated values are never charted. The dossier list opens dossiers that already have data first.
- **Compact AI-103 Lab:** eighteen capabilities are grouped into five tabs with filters, explicit evidence and separate local/Azure status.
- **Clear provider identity:** Dashboard shows the configured Document Intelligence, Nova and evidence-search implementations without implying cloud execution.
- **Power BI-ready export:** 19 tables, relationships and DAX measures are written to the ETL volume. The app does not connect to Power BI.

## Provider-neutral architecture

```mermaid
flowchart LR
    L[10 prepared PDFs or local upload] --> P[Authorization · MIME · hash · ClamAV · durable queue]
    P --> X[OCR · layout · tables<br/>Docling local / Azure DI optional]
    X --> E[Normalized evidence · Qdrant · lexical retrieval]
    E --> N[Nova grounded answer<br/>Ollama local / Azure OpenAI optional]
    X --> C[Data & AI Control Tower]
    E --> C
    N --> C
    X --> A[AI-103 capability checks]
```

Adapters only list and fetch documents or deliver an approved result. OCR, retrieval, the queue, evidence and review exist once and are shared by every source. [Connector architecture, setup, scopes and security](docs/CONNECTORS.md).

## Connectors

| Connector | Status | Notes |
| --- | --- | --- |
| Local files and fictional fixtures | `verified-local` | Default; runs offline |
| Gmail attachments (read-only), Gmail drafts after approval | `implemented-not-live-verified` | Adapter code kept; not shown in Sources & integrations; tested with a mocked Gmail API only |
| Google Drive (read-only) | `implemented-not-live-verified` | Adapter code kept; not shown in Sources & integrations; tested with a mocked Drive API only |
| Azure Document Intelligence and Azure OpenAI | optional | Your own resources; used only when you configure them |
| CSV business data | `verified-local` | Deterministic project assessment |
| WebDAV / Nextcloud, S3 / MinIO, PostgreSQL, generic REST, webhook, CRM write-back | `future` | Planned and disabled; not shown in the workspace |

## Use cases

Each use case runs first with local PDFs. It ships fictional documents labelled `FIKTIVE DATEN`, a list of fields, expected validation results, one answerable question with page evidence and one unanswerable question that must be refused.

The full matrix — where each use case runs, its fixture, entry point, tests, status and the open gaps — is in [docs/USE_CASE_MATRIX.md](docs/USE_CASE_MATRIX.md). The eighteen AI-103 capability groups, their local and Azure status and the in-app checks are on the **AI-103 Lab** page (`/en/ai103`) and in [docs/AI103_CAPABILITY_LAB.md](docs/AI103_CAPABILITY_LAB.md).

| Use case | Deterministic result |
| --- | --- |
| Project and real-estate assessment | Total cost, cost variance, revenue scenarios, margin, cost per m² and schedule variance, all computed in code |
| Document intake from email | Fictional e-mail attachment PDF → shared pipeline; the Gmail path is tested only with a mocked API |
| Classification and extraction | Document type; net plus VAT equals gross |
| Project status summary | Labelled status, progress and risks |
| Contract and risk check | Penalty, cap and warranty compared with review thresholds; not legal advice |
| Order – change order – invoice – acceptance | EUR 1,200 variance and two open defects passed to review |
| ESG evidence completeness | Present, missing and pending evidence; no certification |
| Knowledge assistant with citations | Answers only with cited evidence; unsupported questions are refused |

The main portfolio flow is now **Dashboard → choose one of 10 samples → run extraction → open evidence → ask Nova**. Additional datasets and experiments remain available to developers and tests, but are not part of the three-entry recruiter navigation. A language model may explain saved evidence; deterministic values are still computed in code.

### AI-103 lab: contractor pre-check before accounting

A fictional four-document contractor dossier (contract, change order, invoice, acceptance report) runs through ClamAV, Docling and Qdrant/BM25; a read-only check compares **48.780,00 EUR approved** with the **49.980,00 EUR invoice** on the same gross basis in code (difference **1.200,00 EUR**), cites the source page of both amounts and states missing acceptance and payment evidence. A person reviews the draft under **Reconciliation**; nothing is approved or sent. Python exercises add a read-only agent, Nova drafting, embedded-instruction checks, email triage with PII masking, photo/audio evidence as JSON and OpenTelemetry step timings, plus an opt-in Azure configuration plan. [Guide, pass/fail criteria and results](docs/AI103_CONTRACTOR_PRECHECK.md) · [lab code](labs/ai103/README.md).

Run the offline part without Docker: `cd labs/ai103 && python3 -m unittest discover -s tests -v && python3 -m contractor_lab offline`.
The speech, translation, Voice Live and Azure AI Search exercises run offline on fixtures and sample responses;
their live Azure calls are off by default. Each exercise is marked `local-real`, `local-mock`, `azure-not-run`,
`azure-verified` or `unsupported`; no Azure service is `azure-verified` yet. The status of every service, the open
points and the verification record: [docs/AI103_CONTRACTOR_PRECHECK.md](docs/AI103_CONTRACTOR_PRECHECK.md) and
[docs/AI103_VERIFICATION.md](docs/AI103_VERIFICATION.md).

## Docker quick start

```bash
git clone https://github.com/quocvietphung/document-intelligence-lab.git
cd document-intelligence-lab
node scripts/docker-local.mjs --prepare-model
```

The first run builds the images and downloads the local model once. Open <http://localhost:3000/en>, sign in with the local development account `advisor.demo` / `demo-password`, and stay on **Dashboard**. Choose a sample, run extraction and open its evidence; Nova is available from the same screen. Requirements, health checks and troubleshooting are in [Local Docker workspace](#local-docker-workspace). Google connectors remain developer-only ([notes](docs/CONNECTORS.md#optional-google-gmail-and-drive)).

## Evidence, confidence and human review

- Every extracted value keeps its page, original text and evidence. A matching citation does not prove that the OCR read the original correctly.
- Confidence and relevance scores are not accuracy. Missing values stay unknown instead of being guessed.
- Deterministic rules and thresholds only request review. Nothing is approved, paid or certified automatically.
- Nova answers from authorized evidence, cites sources and refuses unsupported questions. Text inside PDFs and emails is treated as untrusted data.
- Destinations deliver only content that a person previewed and approved. A Gmail draft is never sent by the application.

## Real, simulated or optional

| Runs for real, locally | Simulated (fictional data) | Optional, needs your credentials |
| --- | --- | --- |
| Upload, ClamAV scan, durable queue, Docling extraction, retrieval, Nova with Ollama, DuckDB ETL, deterministic use-case checks, review and audit | The e-mail use case's Gmail path (tested with a mocked API) | Gmail, Google Drive, Gmail drafts (developer adapters, not shown in the workspace), Azure Document Intelligence, Azure OpenAI |

## Current limitations

- No connector has been tested against a real Google account or Microsoft tenant. Labels say so.
- The Google scopes `drive.readonly` and `gmail.compose` are broader than ideal; [why](docs/CONNECTORS.md#3-scopes-and-why-they-are-needed).
- Excel files must be exported as CSV; `.xlsx` parsing is not implemented.
- The planned adapters (WebDAV, S3, PostgreSQL, REST, webhook, CRM write-back) are not implemented.
- Benchmarks use small authored corpora; they are development measurements, not general accuracy.

## About the project

**Document Validation & Evidence — a Python library and a local AI research workspace.**

An MIT-licensed project for turning PDFs into structured data, benchmarked classifications, traceable answers and reviewable findings. It studies **general business**, **insurance**, **construction/real-estate** and **DATEV payroll/banking** documents, without making credit, underwriting, settlement, legal-acceptance or payment decisions.

**Published Python alpha:** [document-evidence-lab 0.1.0a1 on PyPI](https://pypi.org/project/document-evidence-lab/0.1.0a1/) · [release source](https://github.com/quocvietphung/document-intelligence-lab/tree/python-v0.1.0a1). Install the standalone library from PyPI, or clone this repository for the full Docker workspace.

| Entry point | Use it for | Runtime |
| --- | --- | --- |
| **Python library** | Read local PDFs with Docling; inspect page/table evidence; validate amounts, literal text labels and citations | Python only; no Java, Docker, login or LLM |
| **Research workspace** | Manage dossiers, scan uploads, ask Nova, compare RAG/prompt methods, review evidence and build data layers | Java + Next.js + Docker; Keycloak authentication |
| **Python SDK** | Access the Java platform's protected workflow, batch receipts and audit history | Lightweight Python client + an existing Java API and Bearer token |

The library validates Docling output without requiring the platform; the SDK is a separate integration. The source/wheel preview is 0.2.0a1 and is not yet published to PyPI.

[Search the source](#search-the-source-with-xerj) · [Python Quick Start](#python-quick-start) · [Docker workspace](#local-docker-workspace) · [Azure setup](#local-setup-with-azure-ai) · [PDF examples](#pdf-examples) · [AI workflows](#ai-workflows) · [Architecture](#architecture) · [Evidence](#evidence-inspection) · [RAG evaluation](#pdf-backed-rag-evaluation) · [Tests](#development-and-tests)

## AI workflows

Overview distinguishes **18 AI-assisted workflows** from **15 rule-based, navigation and human-review controls**, not 33 models. Every AI entry has a PDF exercise; opening one does not invoke inference. Classification and anomaly comparisons use the optional local scikit-learn worker.

| Workflow | PDF exercise |
| --- | --- |
| Text, layout and OCR | Invoice 51109301 versus its original |
| Table extraction | Invoice lines, VAT and gross total |
| Insurance classification | Four labelled fictional PDF types; compare Java rules, TF-IDF, per-class F1 and review flags |
| Semantic/hybrid search | Shelter wording and its returned source page |
| Local embeddings | Vector versus BM25/hybrid for the same checked question |
| Nova document Q&A | Invoice number, INR currency and total |
| Selected-field explanation | DATEV net earnings versus payout |
| Evidence summary | Invoice facts and missing context |
| Cross-document/amount comparison | Invoices 51109301 and 51109302 separately; no inferred settlement |
| Construction dossier reconciliation | Fictional order, approved change, invoice, acceptance report and site minutes; flag the deliberate EUR 1,200 variance and two open defects |
| Discrepancy explanation | DATEV extraction versus its original |
| Document-request draft | Missing insurance context; no email delivery |
| Manual-review checklist draft | Invoice identity, totals and page sources |
| German terminology | DATEV labels without invented deductions |
| German–Vietnamese summary | Preserved labels, amounts and citations |
| Document chronology | Literal invoice date, no invented deadline |
| Clause/obligation review | Insurance wording; no legal or coverage decision |
| Sensitive-data review draft | Identifier categories; no automatic redaction |
| Local anomaly experiment | Invoice amounts; insufficient-data handling, then source-disjoint holdout evaluation when a suitable cohort exists |

Workflows share the selected extraction/Nova providers. MiniLM is English-focused; relevance scores are not accuracy percentages. Optional PaddleOCR, BGE-M3, reranking and vision need separately prepared weights and live evaluation. [Integration boundaries](docs/AI_INTEGRATIONS.md).

## Current interface

The signed-in local application now opens on **Dashboard** and exposes only **Dashboard**, **Data & AI Control Tower** and **AI-103 Lab** as top-level destinations. All screenshots below were recaptured from this focused interface on 2026-11-18. Advanced experiments remain available through developer commands and tests; they are not additional recruiter-facing pages.

![Current English Dashboard with the three-entry navigation, provider configuration and recruiter-ready PDF workflow](docs/screenshots/workspace-overview-en-2026-11-18.jpg)

![Current Data and AI Control Tower with measured pipeline latency, Bronze to Silver to Gold lineage and data-quality checks](docs/screenshots/document-analytics-en.jpg)

![Current AI-103 Lab with eighteen capability groups and separate local, Azure-ready and Azure-verified status](docs/screenshots/insurance-classification-en.jpg)

### Earlier walkthrough (21 October 2026)

This GIF was recorded before the three-screen navigation and shows the earlier research navigation. It is kept as a dated walkthrough and is not a current screen recording.

![Earlier English walkthrough from 21 October 2026 of the local document research flow](docs/screenshots/document-research-walkthrough-en-2026-10-21-v2.gif)

## Python Quick Start

Use **Python 3.10+**. The standalone library needs no Java, Docker, Keycloak, Azure or LLM. Install the published alpha in an isolated environment:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install 'document-evidence-lab[docling]==0.1.0a1'
```

On Windows PowerShell, activate with `.venv\Scripts\Activate.ps1`. For validation/SDK only, install `document-evidence-lab==0.1.0a1` without the extra. To use the source preview, clone this repository and install `./python[docling]` instead. The package name is `document-evidence-lab`, the import is `document_evidence`, and the CLI is `document-evidence`.

### Read and validate a PDF

```python
from document_evidence import DoclingReader, normalize_money, validate_document

# First preparation explicitly permits model downloads; later reads use cached weights.
document = DoclingReader(allow_model_download=True, timeout_seconds=900).read("invoice.pdf")
report = validate_document(document, required_labels=("Invoice no",))

print(document.pages[0].text)
print(document.tables)
print(report.to_dict())
assert str(normalize_money("2967,11 EUR").amount) == "2967.11"
```

After preparation, use `DoclingReader().read("invoice.pdf")` for offline inference; missing weights fail without cloud fallback. The CLI equivalent for first preparation is:

```bash
document-evidence invoice.pdf --allow-model-download --timeout 900 --output private-result.json
```

Defaults: **unencrypted PDF, four pages, 3 MB, 180-second conversion timeout**. First-use downloads may need the longer timeout above. Models are not bundled. Existing CLI output files are not overwritten; exported text is private. Standalone parsing has no ClamAV scan. Validation preserves original values and reports ambiguous amounts, currencies and literal-label findings; it does not authenticate a document or grant approval. [Python API, offline model paths and examples](python/README.md).

## Python SDK for the Java platform

Start the [Docker workspace](#local-docker-workspace) separately, install the lightweight package and supply a valid Keycloak **API access token**:

```python
import os
from document_evidence.client import PlatformClient

client = PlatformClient("http://localhost:8081", token=lambda: os.environ["LAB_ACCESS_TOKEN"])
case_id = os.environ["LAB_CASE_ID"]
case = client.get_case(case_id)
workflow = client.workflow(case_id)
```

The source preview also exposes `data_layers`, `build_data_layers`, `analytics` and `evaluate_cohort`; these methods are not in PyPI 0.1.0a1.

The callback can provide a refreshed token; the SDK does not log in or renew credentials itself. Java enforces audience, tenant, dossier and roles. Uploads require explicit consent and a persisted request UUID; a receipt is not completed OCR. [Read example](python/examples/platform_read.py) · [SDK and upload behavior](python/README.md#optional-java-sdk). Keep tokens out of source, screenshots and shell history.

<a id="local-docker-with-nova"></a>

## Local Docker workspace

Requirements: Git, **Node.js 22+**, Docker Desktop/Engine with Compose v2, free ports **3000, 8080, 8081**, at least four CPUs and **8 GB Docker RAM**. Leave memory for the host/browser. Keep at least 8 GiB free inside Docker for model preparation, plus space for images, documents and build cache.

Clone the repository, then start from its root:

```bash
git clone https://github.com/quocvietphung/document-intelligence-lab.git
cd document-intelligence-lab
mkdir -p .local/reference-pdfs
node scripts/docker-local.mjs --prepare-model
```

First setup builds the app and CPU-only Ollama runtime, then explicitly downloads **`qwen3:4b-instruct-2507-q4_K_M`** (about 2.5 GB) into a persistent volume. The helper checks space and never prunes data automatically.

Subsequent starts reuse models and databases:

```bash
node scripts/docker-local.mjs
```

Wait for the helper's readiness message. Use `--no-build` only when source and images match. This command starts the **supported production stack**: Java API, Next.js, Keycloak, PostgreSQL, Redis, Qdrant, ClamAV, Docling, local Nova, the offline Python/DuckDB ETL. It clears Azure chat/extraction configuration and has no silent cloud fallback. **It never builds or starts Spark.** The file list lives in [`scripts/compose-files.mjs`](scripts/compose-files.mjs); prove what is rendered with:

```bash
node scripts/check-production-compose.mjs   # renders every profile; fails if any Spark service, image or build appears
curl --fail http://localhost:8081/actuator/health
curl --fail http://127.0.0.1:8765/health
```

| Mode | What leaves the machine |
| --- | --- |
| Local (default) | No document, question or answer. Internet is used only for image builds, ClamAV signature updates and the explicit `--prepare-model` download. The ETL worker runs with `network_mode: none`. |
| Azure (opt-in) | A PDF you confirm for analysis goes to your Azure Document Intelligence resource; Nova sends the question and selected evidence to your Azure OpenAI deployment. |

Health checks and safe shutdown are described in [Docker local setup](docs/DOCKER_LOCAL.md#production-stack-and-the-spark-experiment).

### Sign in through Keycloak

Open [English](http://localhost:3000/en), [Deutsch](http://localhost:3000/de) or [Tiếng Việt](http://localhost:3000/vi), choose **Sign in** and use:

| Local account | Username | Password |
| --- | --- | --- |
| App user: ADVISOR + REVIEWER | `advisor.demo` | `demo-password` |
| Keycloak administrator: `http://localhost:8080/admin/` | `admin` | `local-admin-only` |

These are development credentials for a **fresh identity database**. Existing volumes keep their passwords. Use the app account on the login page, not the administrator account. Start sign-in from the app: temporary authentication URLs expire. Never expose the development realm publicly or reuse its passwords in a deployment.

### Try a complete workflow

1. Stay on **Dashboard** and choose one of the ten prepared PDF samples, for example invoice **51109301**.
2. Run the sample and wait for the local pipeline to finish scanning, extraction, indexing and evidence preparation.
3. Open the result from **Recent results**. Compare the original page with extracted fields, tables and saved evidence.
4. Open Nova and ask: *“What invoice number, currency and gross total are stated? Cite the source page.”* Enter sends; Shift+Enter adds a line break.
5. Wait for a completed **Ollama · Local LLM** answer. Open its citations and compare the PDF; source identity is not semantic verification.
6. Open **Data & AI Control Tower** to inspect measured latency, data-quality checks and RAG/citation observations. Open **AI-103 Lab** to see which capabilities are local, configured, Azure-ready or live-Azure verified.

For the construction/real-estate example, create a **Construction & real estate** dossier and import the five authored fictional PDFs from the same library. The deterministic review links project/order references, compares the order plus approved change against the invoice, and carries open defects and their deadline into human review. It flags the deliberate **EUR 1,200** variance; it never approves acceptance, payment or a legal conclusion.

**App guidance** and compass page tours are local navigation helpers, not document inference. Nova's portrait is an AI-generated fictional character. Expand its reading area for longer answers.

CPU generation can take several minutes. Java admits one local inference at a time (`LOCAL_MODEL_BUSY` for competing requests), with a 360-second model deadline inside the proxy's 380-second deadline. **Stop waiting & request cancellation** tracks backend status; it does not confirm provider termination. [Durable request lifecycle](docs/RELIABILITY_LAB.md#durable-nova-lifecycle).

## Local setup with Azure AI

This alternative keeps Docker on your computer while using **your own Azure OpenAI and Document Intelligence resources**. No VM, AKS or Vercel project is required. Cloud inference can be billable.

### Resources and access

Install Azure CLI. Use an authorized tenant/subscription and resource-scoped roles:

| Resource | Configuration | Developer role |
| --- | --- | --- |
| Azure OpenAI | Resource-root endpoint; compatible deployed Chat Completions/tool-calling model | Cognitive Services OpenAI User |
| Document Intelligence | Custom-subdomain endpoint; `prebuilt-layout` | Cognitive Services User |

An authorized administrator grants these through each resource's **Access control (IAM)**. Do not grant subscription-wide Owner access. Local scripts do not create resources, deploy models or grant roles.

```bash
az login --tenant YOUR-TENANT-ID
az account set --subscription YOUR-SUBSCRIPTION-ID
test -f .env.azure.local || cp .env.azure.example .env.azure.local
```

Edit the ignored `.env.azure.local` file:

```dotenv
AZURE_DOCUMENT_INTELLIGENCE_ENDPOINT=https://YOUR-DOCUMENT-RESOURCE.cognitiveservices.azure.com/
AZURE_OPENAI_ENDPOINT=https://YOUR-OPENAI-RESOURCE.openai.azure.com/
AZURE_OPENAI_DEPLOYMENT=YOUR-CHAT-DEPLOYMENT
```

Use resource-root endpoints, not Foundry project URLs or `/openai/v1` paths. The deployment value is the deployed model's **deployment name**. Confirm compatibility, quota, region and permitted data in your resource.

### Start and test Azure mode

```bash
node scripts/docker-azure.mjs up
```

Keep this terminal running. The helper obtains/renews an Entra token and mounts only its private token directory into Java, not the Azure CLI cache. It never prints tokens. **Ctrl+C stops renewal, not containers**; restart the helper after rebooting. This developer-token bridge is **not Managed Identity**.

Keycloak authenticates app users; Entra authorizes Java's Azure calls. Do not paste Azure tokens or API keys into Keycloak. Preserve organizational network restrictions instead of exposing private resources to bypass a connection error.

Follow the same PDF workflow and verify the extraction identifies **Azure Document Intelligence** and the completed answer identifies **Azure OpenAI**. Previewing does not send a PDF; confirmed analysis does. Azure mode limits each PDF to two pages and 3 MB. [Azure details](docs/AZURE_AI.md).

<a id="7-analyze-a-document-and-test-nova"></a>

Blob intake, the ADF operator bridge, saved-answer evaluation and Application Insights are separate opt-in adapters. They require their own credentials and live verification. Azure cannot directly reach Mac `localhost`; the project provisions no public tunnel. [Optional integration setup](docs/AI_INTEGRATIONS.md).

## PDF examples

Only use fictional or explicitly permitted documents. Private originals and model weights are not distributed with the package or repository.

<a id="kaggle-document-library"></a>

### Reviewed PDF reference library

| Domain | Sample | Exercise |
| --- | --- | --- |
| General documents | Synthetic one-page invoices **51109301–51109304** | Identifiers, INR amounts, tables, evidence checks, prompts and ETL |
| Insurance | Principal definitions/administration and Shelter conditions/personal-liability excerpts | Source search and clause-review drafts; no coverage decision |
| Banking & payroll | Official fictional DATEV Robert-Muster and Melanie-Muster pages | Net earnings versus payout, person/period checks and source evidence |
| Construction & real estate | Five authored fictional German PDFs: order, change, invoice, acceptance and site minutes | Cross-document references, amount variance, open defects and deadline consistency; no payment or legal approval |

Sources: [invoice dataset](https://www.kaggle.com/datasets/devp1866/high-quality-ocr-ready-invoice-pdfs) and [insurance dataset](https://www.kaggle.com/datasets/jpardovega/documents). Review source terms. Kaggle license metadata is not independent clearance of publisher-owned wording. Insurance samples are historical English-language US wording, not German policies or complete individual contracts. The construction/real-estate pack is authored for this repository, fictional and MIT-licensed; it contains no employer, customer or vendor data.

Prepare all hash-pinned references in your activated Python environment. The existing script name is retained for compatibility; authored fixtures are copied locally and publisher-owned samples are downloaded only when explicitly run:

```bash
python -m pip install pypdf==6.10.0
python scripts/prepare-kaggle-references.py --domain all
```

Use `--domain real-estate` to prepare only the bundled fictional construction pack without a network download. The helper verifies hashes/page mappings, refuses changed files and writes under `.local/reference-pdfs/`, outside Git. Missing or changed originals disable library cards rather than silently fetching replacements. Maintainers regenerate the authored PDFs with `scripts/prepare-real-estate-references.py`; changing them requires reviewed hash and test updates. [Sample boundaries](docs/PUBLIC_PAYROLL_TESTS.md).

<a id="datev-payroll-references"></a>

### DATEV payroll

Review the publisher's terms and download the unchanged [official DATEV LODAS sample](https://www.datev.de/content/dam/markenassets/themen-und-produktgruppen/zielgruppen/zielgruppenuebergreifend/shop-assets/personalwirtschaft/lodas-musterauswertung-2025-deutsch.pdf) to `.local/datev-lodas-musterauswertung-2025.pdf`, then run:

```bash
python scripts/prepare-datev-reference.py .local/datev-lodas-musterauswertung-2025.pdf
```

When running the prepared DATEV sample from **Dashboard**, keep `Netto-Verdienst` separate from `Auszahlungsbetrag`. Publisher PDFs retain DATEV's rights. The Python reader can inspect these permitted pages, but its generic label checks do not implement every Java payroll-layout rule.

### Official forms for RAG evaluation

After preparing DATEV and Kaggle, add the reviewed CMS coverage example and IRS blank W-2/instructions with `python scripts/prepare-rag-benchmark.py --download`. This explicitly downloads the two official originals, verifies pinned hashes and prepares private excerpts; it does not call Azure. The [source registry](lib/rag-pdf-sources.json) records publisher links and original-page mappings. See [PDF-backed RAG evaluation](#pdf-backed-rag-evaluation) for results and limits.

## Document pipeline operations

The recruiter-facing **Dashboard** runs one prepared sample at a time and keeps the result compact. The underlying developer workflow still supports processing receipts, batch intake and exports. Batch intake accepts one to four permitted files, a source note and check profile. Each file is scanned; provider limits still apply per file. Profiles are versioned field checks, not trained classifiers.

Receipts record hashes, provider, extraction counts, attempts and actual stages. The same request UUID/content returns its receipt; changed content is rejected. Duplicate/cancel/retry controls do not guarantee exactly-once inference. Manual retry is limited to hash-pinned reference bytes within retention; inspect arbitrary failed uploads before resubmitting. [Queue details](docs/DOCKER_LOCAL.md).

### Bronze, Silver and Gold

After extraction, the offline worker can build the versioned data layers below. The current **Data & AI Control Tower** shows their measured row flow and quality checks; detailed build/export operations remain developer workflows rather than a fourth product page.

- **Bronze:** immutable extraction snapshots and recorded hashes, without another PDF/OCR copy.
- **Silver:** raw fields, normalized amounts, currency and quality findings; ambiguous `03/07/2023` remains unchanged.
- **Gold:** only reviewer-confirmed values, grouped separately by field and currency. Empty Gold is valid for unreviewed evidence.

The offline DuckDB/dbt worker has no network, public port or database password. SCD Type 2 tracks observed changes, not inferred business-effective dates. Unchanged sources may reuse a completed receipt for the current method; past exports stay unchanged. Parquet downloads require dossier authorization and contain private data. Original-PDF expiry does **not** delete analytical copies, chat history or research labels.

### Document analytics and local ML

The current **Data & AI Control Tower** summarizes measured ETL latency, lineage and data-quality checks. The versioned export includes `document_facts`, `field_observations`, `invoice_lines` and `quality_findings`, alongside Bronze/Silver/Gold. Fields preserve raw/original values and page references. Invoice lines require uniquely observed table headers and cells; unsupported layouts remain unparsed. Findings cover missing invoice fields, duplicate original hashes, ambiguous values and differences between observed line sums and the recorded total. A line-sum finding requests inspection of completeness, taxes and rounding; it does not establish an invalid invoice.

![Current Data and AI Control Tower pipeline view with measured latency, lineage and seven data-quality checks](docs/screenshots/document-analytics-en.jpg)

Java projects run/finding records into PostgreSQL with tenant, dossier and source version. Only REVIEWER/ADMIN can record a finding review; it never approves the PDF or changes OCR. Source changes invalidate current results. Older ETL methods remain in history; rebuild once to produce the current analytical tables.

To enable the optional CPU ML worker:

```bash
node scripts/docker-local.mjs --with-analytics
```

After ETL completes, expand **Local cohort experiment**, read the private-data notice and choose **Evaluate cohort**. This runs Isolation Forest against a median/MAD baseline, separately for each document type, field and currency. It requires **30 reviewed, unambiguous documents with distinct original PDF hashes** per cohort. Repeated originals are excluded; train/holdout hashes are disjoint and only held-out documents receive scores. The feature is a signed-log amount, with fixed seed/library/method versions. Related templates/vendors can still span the split; byte-hash separation does not prove statistical independence. A zero-MAD baseline abstains. This experiment does not promote a model into operational use.

**One invoice, two DATEV pages or nine mixed-domain PDFs are not a trained anomaly benchmark.** Such inputs correctly return **Insufficient baseline data**. Without independent anomaly labels, precision, recall and PR-AUC remain unmeasured; decision scores are not fraud probabilities. Synthetic contract tests exercise the implementation, not business accuracy.

The worker reads immutable Parquet through a read-only ETL mount, verifies manifest/artifact hashes and writes a separate private analytics volume. It has no network or database password. Sufficient cohorts produce private versioned model artifacts with checksums, training-source hashes and `operationalApproval: false`; incomplete or modified versions are not silently reused. Model artifacts can encode properties of training data and have their own retention; only load trusted artifacts. MLflow records local experiment parameters, source/model fingerprints and measured counts in SQLite; it does not log PDF text, raw amounts, model weights, prompts or tokens. MLflow telemetry is disabled. The optional operator UI is separate from application access control and remains on loopback:

```bash
docker compose -f docker-compose.yml -f docker-compose.platform.yml \
  -f docker-compose.etl.yml -f docker-compose.ml.yml \
  --profile tracking up -d --build mlflow
```

Open [local MLflow](http://localhost:5005), choose **Model training → Experiments → document-cohort-evaluation**. In **Settings → General**, turn off browser UI telemetry as well; that preference is separate from the configured server/SDK telemetry flag. Its UI image is built only on explicit request. Stop that UI when finished with the same Compose files followed by `stop mlflow`. Application reads, experiment submission and finding reviews still require a valid API Bearer token. Derived analytics and tracking have separate retention from the original PDF. MLflow is an optional operator tool and is intentionally absent from the three-entry recruiter navigation.

![Current AI cost and model benchmark view with configured cost, valid observations and Power BI-ready export](docs/screenshots/document-mlflow-en.jpg)

The [measured Docker acceptance report](docs/benchmarks/document-analytics.json) covers a real prepared invoice and the nine-PDF dossier. Both correctly abstain from anomaly training. It also records the one-invoice Spark/DuckDB parity check; these bounded checks do not establish business anomaly accuracy.

### Experimental Spark benchmark (not deployed)

**DuckDB is the supported production and local analytics engine** (Bronze → Silver → Gold above). Spark is an optional scalability benchmark over the same completed exports. It is **not** part of the production Compose stack, the Azure VM deployment or the production image security gate.


PySpark reads the same completed exports and performs exact-decimal aggregate/row-count parity checks against DuckDB. It runs as one bounded **`local[2]`** process, without a cluster or Azure service. It preserves the reviewed/VALID Gold gate and separates fields/currencies; results go to a new directory rather than the ETL database.

**Why Spark is excluded:** the parity check passes, but Trivy reports unresolved HIGH/CRITICAL vulnerabilities in Java libraries bundled inside PySpark 4.2.1 (shaded Hadoop/Spark/Netty JARs, for example `netty-handler` and `lz4-java`); the scan on 2026-11-09 reported 62 findings (59 HIGH, 3 CRITICAL). They come from upstream artifacts bundled in the pinned PySpark wheel, not from this project's ETL code. Spark is therefore not approved for production, shared hosting or untrusted Parquet. Its tests and its real, unsuppressed image scan run in the separate [Spark research workflow](.github/workflows/spark-research.yml); a red result there does not mean the production deployment contains Spark.

Copy the **scope/run pair** from **Document analytics → Parquet · PySpark**, then run:

```bash
node scripts/run-document-spark.mjs --snapshot '<scope>/<etl-run-id>'
# Optional synthetic row-volume experiment using that same source snapshot:
node scripts/run-document-spark.mjs --snapshot '<scope>/<etl-run-id>' --repeat 1000
```

The helper explicitly builds the optional image and runs it once; the result path is printed. `benchmark.json` records hashes, real source-document count, generated row count, engine version, parity and timings. The Spark timing includes JVM/session startup and query work; the DuckDB timing is an in-process query, so they are not equivalent cold-start measurements. Repetition is labelled **synthetic-repetition**, not additional PDFs or distributed throughput. There is no automatic Spark cluster or model download. The first image build downloads PySpark/JVM dependencies.

PDF exercises:

| Input | What to inspect |
| --- | --- |
| Invoice 51109301 | INR 1,844,673.60, observed line cells, `03/07/2023` ambiguity, exact source pages and unreviewed Gold exclusion |
| Invoice 51109302 | A separate invoice; preserve its identity and check currency-separated aggregates |
| DATEV Robert/Melanie | Decimal-comma amounts and separate net earnings/payout fields; no invented deductions |
| Insurance wording | Missing structured fields remain findings; no invented premium or coverage decision |

Runtime limits: optional ML worker 768 MiB / 1 CPU; tracking UI 1 GiB / 1 CPU; Spark batch 2 GiB / 2 CPUs. These are caps, not measured consumption. The tracking server's background job execution is disabled; experiments run through the offline worker. Run large batches separately from local Nova and the tracking UI on an 8 GiB Docker allocation. Keep the standalone Python package lightweight; analytics dependencies belong to their own Docker modules.

## Architecture

```mermaid
flowchart TD
    PDF[Permitted local PDF] --> PY[Python library · DoclingReader]
    PY --> EV[Pages, hierarchy, reading order, tables and source IDs]
    EV --> V[Deterministic validation and exact evidence checks]
    PDF --> INSPECT[Optional Python inspection · PDFium / Tesseract]
    INSPECT --> GEOM[Native tag tree · original-page boxes]
    GEOM --> V
    SDK[Optional Python SDK · Bearer token] --> JAVA
    B[Browser · Next.js workspace] -->|OIDC code + PKCE| K[Keycloak]
    B -->|API-audience Bearer token| N[Next.js API proxy]
    N --> JAVA[Java / Spring Boot · tenant and dossier authorization]
    JAVA --> DB[(PostgreSQL · evidence, jobs, reviews and audit)]
    JAVA --> Q[Durable queue · ClamAV · consent and limits]
    Q --> D{Selected document provider}
    D --> DC[Docling in Docker]
    D --> AZD[Azure Document Intelligence · opt-in]
    JAVA --> R[MiniLM ONNX · Qdrant · BM25]
    R --> LC[LangChain4j · authorized evidence context]
    LC --> OL[Ollama CPU · local Nova]
    LC --> AZO[Azure OpenAI · opt-in]
    JAVA --> ETL[Offline Python worker · private spool]
    ETL -->|Bounded original PDF inspection| INSPECT
    ETL --> DUCK[DuckDB / dbt · versioned transformations]
    DUCK --> LAYERS[Bronze / Silver / reviewed Gold · Parquet]
    DUCK --> FACTS[Document facts · field observations · invoice lines · quality findings]
    FACTS --> PROJECTION[Java · source-versioned analytics and reviewer notes]
    PROJECTION --> DB
    FACTS --> ML[Optional offline Isolation Forest / MAD · held-out cohorts]
    ML --> TRACK[Local MLflow · SQLite metadata]
    ML --> PROJECTION
    CORPUS[Authored labelled insurance PDFs · fixed template families] --> JAVA
    JAVA -->|Private file spool · explicit benchmark request| CLASSIFIER[Offline TF-IDF / Logistic Regression · actual Java rule baseline]
    CLASSIFIER --> TRACK
    CLASSIFIER -->|Versioned experiment report · no document type changes| DB
    LAYERS --> SPARK[Experimental PySpark benchmark · not deployed]
    JAVA --> OBS[Redis quotas · optional OpenTelemetry]
```

Python and Java do not require the same runtime. Shared fixtures compare citations and supported validation cases; Python output is not automatically trusted or inserted into the Java database. Java's Docling bridge remains intact. No extra Python HTTP microservice is needed for package installation.

In the workspace, one document provider and one Nova provider are selected; the branches are alternatives, not an ensemble or cloud fallback. Standalone Python never calls Nova. Cloud adapters require separate credentials and explicit execution. Keycloak authenticates users; Entra authorizes Azure service calls.

## Research scope

The lab studies document extraction, insurance-document classification, cross-document construction dossier review, evidence preservation, multilingual retrieval and source-bound generation across general business, insurance, real-estate and payroll documents. [AI workflows](#ai-workflows) lists the user-facing tasks; [architecture](#architecture) shows their providers and trust boundaries.

### Insurance classification benchmark

The insurance classifier remains a developer benchmark run through the optional local ML worker and its one-shot script; it is no longer a separate product page. The current **AI-103 Lab** links capability claims to evidence and explicitly separates local execution from Azure configuration and live verification. No new service, deep-learning weights or Azure resource is required for the local classifier benchmark.

The [corpus manifest](services/credit-api/src/main/resources/classification/manifest.json) identifies **66 authored fictional one-page PDFs**, with MIT-licensed generated content. Four labels are used: *Schadenmeldung, Versicherungsschein, Rechnung, Sonstiges*. Five template families per class produce three variants each: **36 train / 12 validation / 12 test**, plus **6 challenge packets**. The test set has only **four held-out template families, one per class**, with three variants each. An entire family stays in one split, as do exact source/text hashes. These fixtures are separate from the existing DATEV/Kaggle library. They are not customer records, documents from a real insurer or a representative insurance corpus.

Java verifies each PDF hash, reads its native text with PDFBox and applies the **actual `DocumentExtractor` rules**. The offline Python worker fits word/character TF-IDF and class-weighted Logistic Regression on **training page text only**; labels, filenames and group IDs are excluded from features. Fixed score/margin thresholds and rule/model disagreement request review. Model scores are uncalibrated. The validation and test reports count every labelled PDF, including review cases; selective coverage is reported separately.

The [measured Docker report](docs/benchmarks/insurance-classification.json) records a test macro F1 of **0.375 for Java rules** and **1.0 for this model on 12 synthetic test PDFs**. **All 12 still require review at the declared thresholds: gate coverage is 0%, not automated-processing success.** All six challenge cases were flagged for review. These are benchmark flags; no operational work item is automatically created. This development corpus was inspected while implementing the feature; it is not a blind independent holdout. Native-text classification does not measure scanned-OCR robustness, visual/layout understanding, language generalization or real insurance accuracy. No operational document type or approval is changed.

Use **Export report JSON** or **Export predictions CSV** for the measured output. **Export benchmark input** downloads the exact native-PDF/rule observations used by Java. To reproduce it in a one-shot offline Docker container:

```bash
node scripts/run-document-classification.mjs --input /path/to/classification-input.json
```

The helper builds the shared ML image and prints the private report/model directory in the analytics volume. MLflow records the `insurance-document-classification` experiment in local SQLite; its HTTP UI is optional. No PDF text, prompt or token is logged to tracking. Model artifacts stay private and are not automatically promoted. The lightweight Python package gains no scikit-learn dependency and no PyPI release is performed.

To regenerate fixtures, run `python scripts/prepare-classification-benchmark.py` in a development environment with ReportLab. Regeneration can change PDF hashes; update the corpus version, rerun the Java extraction and benchmark, and review the resulting labels. The included v2 fixes a fictional damaged-object field; it is not a fresh independent test set.

![Current AI-103 Lab with compact capability tabs, local evidence and explicit Azure verification status](docs/screenshots/insurance-classification-en.jpg)

### Evidence inspection

On **Dashboard**, open a completed sample from **Recent results** and inspect a field, table cell or recorded source occurrence:

- Compare the **original crop, recorded OCR and answer value**. Matching a citation does not prove the OCR read the original correctly.
- Repeated values retain separate occurrence IDs. Selecting a candidate is explicit; page references cannot identify the correct occurrence by themselves.
- Inspect Docling's heading/list/table hierarchy, reading order, header roles and cell spans. Native PDF tags are reported separately from inferred structure; neither certifies accessibility.
- Choose **Check source location & OCR → Inspect locally** for an independent PDFium/Tesseract inspection through the offline ETL worker. Geometry and unsupported orientations remain visible limitations.
- Reviewer OCR corrections, field confirmation and revised AI answers are separate, audited actions. Original OCR and previous answers remain unchanged.

![Current Dashboard evidence view with the original invoice page, extracted values, source evidence and Nova explanation actions](docs/screenshots/evidence-inspection-en.jpg)

<details>
<summary>Structure and independent local inspection</summary>

![Current evidence view showing Docling structure, native tags and reading order](docs/screenshots/document-structure-en.jpg)

Agreement is labelled **not verified**. Reports contain private source text/crops and must stay private. For exact-location inspection and `evaluate_document`, use the **source/wheel preview 0.2.0a1**; these APIs are not in the published PyPI 0.1.0a1. See the [Python inspection guide](python/README.md#inspect-native-tags-and-exact-pdf-locations), [quality dimensions](python/README.md#source-bound-quality-dimensions) and [measured reports](#development-and-tests).

</details>

### PDF-backed RAG evaluation

The lab now includes a [registry of nine prepared PDF references](lib/rag-pdf-sources.json) and [77 authored questions](lib/rag-pdf-questions.json) covering DATEV payroll, invoices, insurance and blank tax forms. CMS and IRS add official examples; publisher-owned references stay private. CFPB links that could not be downloaded are recorded separately and are not counted in measured results.

The current **Data & AI Control Tower → RAG & Citation Quality** tab shows only observations that have actually run and labels unavailable metrics as **Not run**. The developer benchmark compares **BM25 / Vector / Hybrid / RRF / Previous Hybrid** with multiple relevant pages, tuning/held-out groups, Hit@5, Recall@5, unique-source Precision@5, nDCG@5, MRR@5 and ranking p50/p95. Unanswerable questions remain explicit; retrieval does not certify a model's refusal or answer correctness. Lexical matching uses term frequency, compound identifiers and a small explicit EN/DE/VI glossary; it never rewrites stored source amounts.

All nine prepared PDFs passed the local ClamAV/Docling intake. The [measured report](docs/benchmarks/rag-pdf-retrieval.json) compares the same 69 answerable questions; eight unanswerable questions are kept separately:

| Docling extraction · page labels | Hit@5 | Multi-source Recall@5 | MRR@5 |
| --- | ---: | ---: | ---: |
| Previous Hybrid | 95.65% | 94.93% | 87.44% |
| Current Hybrid | 100.00% | 99.28% | 93.53% |

These are development measurements, not overall RAG accuracy. Excerpts of the same original stay in one group; two invoice originals still share a template. BM25 alone performs competitively and RRF does not consistently improve results. The report includes every method, separate tuning/held-out metrics and a separate native-text comparison. Cross-page text retains its own page spans; overlapping table predictions are withheld with an explicit warning while source text remains inspectable.

![Current RAG and Citation Quality view with honest Not run states and a measured prompt-injection blocked rate](docs/screenshots/rag-pdf-evaluation-en.jpg)

[Preparation, actual Docker pipeline, native-text comparison and metric definitions](docs/RESEARCH_WORKSPACES.md#reproducible-multi-domain-pdf-rag-benchmark). No new model download or paid Azure service is required for this benchmark.

## Development and tests

Core Python checks need no model, cloud credentials, Java or Docker. Run from a prepared source environment:

```bash
python -m pip install './python[dev]'
python -m unittest discover -s python/tests -v
python -m build python
python -m twine check python/dist/*.whl python/dist/*.tar.gz
python python/tools/check_distribution.py python/dist
```

Workspace checks require Node.js and JDK 21/Maven; authenticated acceptance also needs the running Docker stack:

```bash
npm run verify
mvn --batch-mode -f services/credit-api/pom.xml verify
node scripts/test-oauth.mjs
TEST_EVIDENCE_INSPECTION=1 node scripts/test-oauth.mjs
TEST_DOCUMENT_STRUCTURE=1 node scripts/test-oauth.mjs
TEST_RAG_PDFS=prepare node scripts/test-oauth.mjs
TEST_RAG_PDFS=measure node scripts/test-oauth.mjs
TEST_DOCUMENT_CLASSIFICATION=1 node scripts/test-oauth.mjs
TEST_CONNECTORS=1 node scripts/test-oauth.mjs
TEST_CONTRACTOR_PRECHECK=1 node scripts/test-oauth.mjs
```

Prepare the [PDF sources](#pdf-examples) first for RAG acceptance. These checks create research records, not human approvals. [Research recipes and metric definitions](docs/RESEARCH_WORKSPACES.md) · [Python wheel/Docling checks](python/README.md#development) · [Nova, recovery and cancellation](docs/RELIABILITY_LAB.md).

| Measured artifact | Scope and limits |
| --- | --- |
| [PDF RAG comparison](docs/benchmarks/rag-pdf-retrieval.json) | Nine prepared PDFs, 77 questions; page-level retrieval, not answer factuality |
| [Insurance classification](docs/benchmarks/insurance-classification.json) | 66 authored fictional PDFs; 12 template-held-out test cases, not representative insurance accuracy |
| [Synthetic source locations](docs/benchmarks/synthetic-grounding.json) | 128/128 labelled locations at IoU ≥ 0.5 across 32 generated PDFs; not representative business accuracy |
| [Text, table and reading order](docs/benchmarks/structure-quality.json) | One generated page: six cell matches, 15 anchor-pair matches, six character edits in 369 reference characters; not TEDS or general OCR accuracy |

Labels and PDF hashes are recorded in each report. Synthetic labels come from generated content; the business-reference pack was prepared by the development agent, not independently human-approved. Parser tests, retrieval tests and model-generation tests measure different things.

### Branches

Only `master` and `develop` are kept. `develop` is the integration branch: finished work is squash-merged into it, and `master` is fast-forwarded to the same commit. Work branches are deleted after they are merged.

### CI and package releases

Platform CI checks web, Java, ETL (including the PDF-based DuckDB production flow), local ML benchmarks, Keycloak and Docker/OIDC.

| Workflow | Role |
| --- | --- |
| `Verify platform` | Production: web, Java, ETL, analytics, Keycloak, Docker/OIDC |
| `Production dependency and image security` | Production, blocking: secret history, dependency audit, and Trivy HIGH/CRITICAL on every image this repository builds for the stack (API, web, ETL, analytics); it first asserts that the production Compose stack has no Spark |
| `Spark research experiment (non-production, not deployed)` | Research only: Spark parity tests and the real Spark image scan, expected to stay red until upstream fixes the bundled JARs |

`develop` and `master` currently have no branch protection. When it is enabled, require the three production workflows above and do not require the Spark research workflow. Third-party base images (PostgreSQL, Keycloak, Redis, Qdrant, ClamAV, Docling, Ollama) are pulled as published and are not part of this repository's image scan.

Python CI checks **3.10–3.14**, wheel/sdist metadata, licence and package contents; its opt-in Docling smoke job downloads models explicitly. Pushing `master`/`develop` **does not publish PyPI or deploy Azure/Vercel**.

The published package is **0.1.0a1**; source/wheel preview is **0.2.0a1**. A future release requires a reviewed matching `python-v<version>` tag, the manual `python-publish.yml` workflow and owner approval of the protected `pypi` environment. Its Trusted Publisher is scoped to this repository/workflow/environment. TestPyPI is not configured. Verify a clean installation before announcing a release; existing PyPI files and descriptions are not updated by README edits. [Release workflow](.github/workflows/python-publish.yml).

## Storage and troubleshooting

The local helper builds application services sequentially, caps service RAM/CPU and keeps one Docling conversion worker. Nova loads on first use and releases idle model memory after five minutes; `--warmup` is explicit. On the tested 16 GB host, Docker used an 8 GiB allocation. Avoid concurrent OCR, generation and builds on a constrained laptop. [Resource limits](docs/DOCKER_LOCAL.md#local-memory-profile).

- **Private data:** keep PDFs, reports, models, tokens, environment files, dumps and Terraform state out of Git. [Security](SECURITY.md) · [Third-party terms](THIRD_PARTY_NOTICES.md).
- **Preserve volumes:** accounts, PDFs, databases, models and ETL persist separately. Do not use `down -v`, volume prune or system prune as troubleshooting shortcuts.
- **Nova/Azure errors:** check the selected provider, service logs, token renewal and resource-scoped permissions. App login is separate from Azure login. Busy/uncertain model calls are not retried automatically; check saved answer history before resubmitting.
- **Backups and retention:** use `node scripts/backup-workspace.mjs --create`, then verify the printed backup with `--verify`. Restores use isolated destinations. History cleanup defaults to dry run; PDF expiry does not erase analytical/chat/reference history. [Recovery and cleanup instructions](docs/RELIABILITY_LAB.md#backup-and-restore-checks).

Stop all local services without deleting their data:

```bash
OLLAMA_CHAT_MODEL=qwen3:4b-instruct-2507-q4_K_M docker compose \
  -f docker-compose.yml -f docker-compose.platform.yml -f docker-compose.docling.yml \
  -f docker-compose.nova-local.yml -f docker-compose.etl.yml \
  -f docker-compose.local-resources.yml stop
```

`storage-init`/`etl-init` exiting 0 is expected. Ports bind to loopback. Historical `credit-*` realm/service/volume names preserve compatibility; changing the Compose project name does not migrate data. [Docker diagnostics](docs/DOCKER_LOCAL.md#logs-and-troubleshooting).

## Project guide

| Location | Responsibility |
| --- | --- |
| `python/` | Standalone library, SDK, CLI, examples and tests |
| `python/src/document_evidence/contracts/` | Shared synthetic validation fixtures |
| `app/`, `components/workspace/`, `lib/` | Localized web UI, contracts and frontend tests |
| `services/credit-api/` | Java authorization, processing, evidence, workflows and audit |
| `services/credit-api/src/main/java/dev/creditlab/sources/` | Provider-neutral source, business-data and destination contracts, Gmail, Drive and local adapters, use-case checks |
| `services/credit-api/src/main/resources/use-cases/` | Fictional use-case PDFs, CSV, mock Gmail message and catalog (regenerate with `scripts/prepare-use-case-fixtures.py`) |
| `services/document-etl/` | Offline DuckDB/dbt and Parquet |
| `infra/keycloak/` | Local development realm |
| `scripts/` | Startup, Azure token bridge, private sample preparation and acceptance |
| `.github/workflows/` | Platform checks and separately gated Python packaging/release |

More: [Connectors](docs/CONNECTORS.md) · [Python](python/README.md) · [Docker](docs/DOCKER_LOCAL.md) · [Local document AI](docs/LOCAL_DOCUMENT_AI.md) · [Azure AI](docs/AZURE_AI.md) · [Research](docs/RESEARCH_WORKSPACES.md) · [Nova](docs/NOVA_TRUST.md) · [Operations](docs/RELIABILITY_LAB.md).

## Search the source with XERJ

[![XERJ Corpus Hub contributor](https://hub.xerj.org/contributors/quocvietphung/badge.svg)](https://hub.xerj.org/contributors/quocvietphung)

For code review, an AI agent can use XERJ to index this public repository and retrieve implementation passages with file paths. This is a separate developer tool; running the application or Nova does not require it. See the [Corpus Hub entry](https://hub.xerj.org/corpus/quocvietphung--document-intelligence-lab) for its current publication status.

The Hub reference names commit [`cd45b95171f9497bb298c4e8ad2c3d64c822f706`](https://github.com/quocvietphung/document-intelligence-lab/tree/cd45b95171f9497bb298c4e8ad2c3d64c822f706). The steps below reproduce that historical snapshot locally, independently of downloadable pack availability. Newer features on `master` may be absent; always identify the commit used in an answer. Selection for the Hub is not an audit or an accuracy certification.

<details>
<summary>Search the pinned reference locally (macOS/Linux)</summary>

Install XERJ using its [official installation guide](https://xerj.org/docs/install), then check each command's result before continuing. Use a new reference directory outside your working checkout so private PDFs, credentials and runtime files are not indexed. Port 9200 must be free; do not replace an existing node. [CLI and query reference](https://xerj.org/llms.txt).

**Terminal 1:** verify usage, clone the reference and start the local node. The node's data directory is a sibling of the indexed source, never inside it. Keep this terminal running; `Ctrl+C` stops this node.

```bash
xerj --help
mkdir document-lab-reference
cd document-lab-reference
git clone https://github.com/quocvietphung/document-intelligence-lab.git
git -C document-intelligence-lab checkout --detach cd45b95171f9497bb298c4e8ad2c3d64c822f706
git -C document-intelligence-lab rev-parse HEAD
export XERJ_DISABLE_FEEDBACK=true
xerj --insecure --bind 127.0.0.1 --port 9200 --data-dir ./xerj-data
```

Verify the checkout prints the pinned SHA and the node starts on loopback. `--insecure` disables authentication/TLS for this local reference node only; keep its listeners on loopback. Feedback submission is disabled for this walkthrough. See [XERJ's authentication and network documentation](https://xerj.org/docs/security).

**Terminal 2:** open the same `document-lab-reference` directory, index only the reference clone, inspect the map and search for an actual symbol in that snapshot:

```bash
export XERJ_DISABLE_FEEDBACK=true
xerj autoindex ./document-intelligence-lab --url http://127.0.0.1:9200 --prefix document-intelligence-la --progress plain
xerj autoindex map --url http://127.0.0.1:9200
curl --fail --silent --show-error \
  -X POST 'http://127.0.0.1:9200/document-intelligence-la-*/_search' \
  -H 'Content-Type: application/json' \
  -d '{"size":3,"_source":["ax_path","defs","body"],"query":{"multi_match":{"query":"SelectedFieldEvidence","fields":["defs^3","body","title"]}}}'
```

Read the indexing summary before querying: exit 0 means complete; exit 3 means completed with skipped/junk files that need inspection; other nonzero results require following the CLI's diagnostic. The map describes indexed fields; it does not answer a code question by itself. Check the search response has relevant hits, then inspect their passages. If it has none, report that rather than inventing an implementation.

An example question for an agent is: **“How does `SelectedFieldEvidence` restrict the evidence passed to Nova?”** Ask it to use the returned passages, cite each hit's `_source.ax_path` (and line numbers when supplied), identify the pinned commit and distinguish source findings from inference. Retain the [MIT copyright notice](LICENSE) and credit Viet Phung and the repository contributors when adapting their code. An indexed hit alone does not verify application behavior.

</details>

## License and limits

Project code: [MIT](LICENSE). Contributions: [CONTRIBUTING](CONTRIBUTING.md). Software, model weights and publisher PDFs retain their own terms. This is research software, not a production-certified banking/insurance system, certified translation service, legal advisor or payment application. Human review remains required for consequential use.
