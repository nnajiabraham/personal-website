# Thin wrappers around pnpm. `corepack enable` once, or replace PNPM with `npx -y pnpm@12`.
PNPM ?= pnpm

.PHONY: install dev build preview lint check validate-content new-post deploy-status audit audit-size audit-axe audit-lighthouse resume-pdf

install:
	$(PNPM) install --frozen-lockfile

dev:
	$(PNPM) dev

build:
	$(PNPM) build

preview:
	$(PNPM) preview

lint:
	$(PNPM) lint

# Everything CI should run, in order.
check: lint
	$(PNPM) typecheck
	$(PNPM) validate-content
	$(PNPM) build
	@! grep -rnIE "$$(printf '\342\200\224|\342\200\223')" src content dist/client || (echo "em or en dash found in copy" && exit 1)

validate-content:
	$(PNPM) validate-content

# Run against an existing build in dist/client. `make check` builds it.
audit: audit-size audit-axe audit-lighthouse

audit-size:
	$(PNPM) audit:size

audit-axe:
	$(PNPM) audit:axe

audit-lighthouse:
	$(PNPM) audit:lighthouse

# Reprint public/abraham-nnaji-resume.pdf from /resume/ after editing src/content/resume.ts. Needs Chrome.
resume-pdf:
	PNPM="$(PNPM)" scripts/resume-pdf.sh

# make new-post TEMPLATE=article SLUG=my-post
new-post:
	$(PNPM) new-post $(TEMPLATE) $(SLUG)

deploy-status:
	npx -y netlify-cli@latest status
