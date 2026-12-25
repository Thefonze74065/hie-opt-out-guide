import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "hie-opt-out-guide",
		compatibilityDate: "2026-12-17",
		entrypoint: "worker/index.js",
		workersDev: false,
		previewUrls: true,
		domains: ["hie.linagupta.com"],
		assets: {
			// Only the form needs code. Everything else is a static file.
			runWorkerFirst: ["/api/*"],
		},
		env: {
			EMAIL: bindings.sendEmail({
				allowedSenderAddresses: ["requests@hie.linagupta.com"],
			}),
			REQUEST_FROM: bindings.text("requests@hie.linagupta.com"),
			// Where requests go. A secret, so the address stays out of the repo.
			REQUEST_TO: bindings.secret(),
			LIMIT: bindings.rateLimit({
				namespace: "1001",
				simple: { limit: 3, period: 60 },
			}),
		},
	},
});
