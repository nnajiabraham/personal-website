# Thin wrappers around pnpm. `corepack enable` once, or replace PNPM with `npx -y pnpm@12`.
PNPM ?= pnpm

.PHONY: install dev build preview lint check validate-content new-post deploy-status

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
	@! grep -rn "$$(printf '\342\200\224')" src content dist/client || (echo "em dash found in rendered copy" && exit 1)

validate-content:
	$(PNPM) validate-content

# make new-post TEMPLATE=article SLUG=my-post
new-post:
	$(PNPM) new-post $(TEMPLATE) $(SLUG)

deploy-status:
	npx -y netlify-cli@latest status
