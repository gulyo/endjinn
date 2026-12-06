import fs from "node:fs";
import path from "node:path";
import { bundlePeer, resolvePeer } from "./bundle.ts";
import { normalizeExports } from "./exports.ts";
import { collectFiles, resolvePackageDir } from "./publish.ts";

/** The `package.json` shape the plugin reads (only the `exports` field matters). */
interface PackageJson {
	exports?: string | Record<string, string | Record<string, string> | undefined>;
}

/**
 * Run the publish logic: copy the workspace libraries, bundle the peer dependencies into single
 * browser ESM files, and write `manifest.json` and `importmap.json` into the `outDir`.
 */
export async function runPublish(
	outDir: string,
	outputDir: string,
	peerDir: string,
	allLibraries: string[],
	allPeers: string[],
	importMap: Record<string, string>,
	buildId: string,
	warn: (msg: string) => void,
): Promise<void> {
	const manifest: Record<string, Record<string, string>> = {};
	const projectRoot = process.cwd();
	const external = [...allLibraries, ...allPeers];

	// Remove any previously-published output first, so stale folders from an earlier build (or a project
	// that does not empty its out dir) never accumulate alongside the freshly-published ones.
	for (const subDir of [outputDir, peerDir]) {
		fs.rmSync(path.join(outDir, subDir), { recursive: true, force: true });
	}

	for (const libName of allLibraries) {
		publishPackage(libName, outputDir, outDir, manifest, projectRoot, buildId, warn);
	}
	for (const peerName of allPeers) {
		await publishPeer(peerName, peerDir, outDir, manifest, projectRoot, external, warn);
	}

	fs.mkdirSync(outDir, { recursive: true });
	fs.writeFileSync(path.join(outDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
	fs.writeFileSync(path.join(outDir, "importmap.json"), `${JSON.stringify({ imports: importMap }, null, 2)}\n`);
}

/**
 * Publish a single package (workspace lib or peer dep) into the output directory.
 */
function publishPackage(
	pkgName: string,
	subDir: string,
	outDir: string,
	manifest: Record<string, Record<string, string>>,
	projectRoot: string,
	buildId: string,
	warn: (msg: string) => void,
): void {
	const name = pkgName.split("/").pop() ?? pkgName;
	const folderName = `${name}_${buildId}`;
	const pkgDir = resolvePackageDir(pkgName, projectRoot);
	if (pkgDir == null) {
		warn(`@endjinn/vite-plugin-publish-lib: could not resolve package "${pkgName}".`);
		return;
	}

	const pkgJsonPath = path.join(pkgDir, "package.json");
	let pkgJson: PackageJson;
	try {
		pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, "utf-8")) as PackageJson;
	} catch {
		warn(`@endjinn/vite-plugin-publish-lib: could not read "${pkgJsonPath}".`);
		return;
	}

	if (pkgJson.exports == null) {
		warn(`@endjinn/vite-plugin-publish-lib: no "exports" field in "${pkgJsonPath}".`);
		return;
	}

	const sections = normalizeExports(pkgJson.exports);
	const { files, commonDir } = collectFiles(pkgDir, sections, outDir, subDir, folderName);
	for (const { src, dest } of files) {
		fs.mkdirSync(path.dirname(dest), { recursive: true });
		fs.copyFileSync(src, dest);
	}

	const libManifest: Record<string, string> = {};
	for (const [section, value] of Object.entries(sections)) {
		if (value.importFile != null) {
			const rel = path.relative(commonDir, path.resolve(pkgDir, value.importFile)).split(path.sep).join("/");
			libManifest[section] = [subDir, folderName, rel].join("/");
		}
	}
	manifest[pkgName] = libManifest;
}

/**
 * Bundle a single peer dependency into one browser ESM file (via {@link bundlePeer}) and copy the
 * result into the output directory. The bundle is cached by `peer@version`, so it is produced once
 * and reused across every host build.
 */
async function publishPeer(
	peerName: string,
	peerDir: string,
	outDir: string,
	manifest: Record<string, Record<string, string>>,
	projectRoot: string,
	external: string[],
	warn: (msg: string) => void,
): Promise<void> {
	const peer = resolvePeer(peerName, projectRoot);
	if (peer == null) {
		warn(`@endjinn/vite-plugin-publish-lib: could not resolve peer "${peerName}".`);
		return;
	}
	try {
		const cacheFile = await bundlePeer(peer, external);
		const dest = path.join(outDir, peerDir, peer.bundleName);
		fs.mkdirSync(path.dirname(dest), { recursive: true });
		fs.copyFileSync(cacheFile, dest);
		const peerManifest: Record<string, string> = {};
		peerManifest["."] = `${peerDir}/${peer.bundleName}`;
		manifest[peerName] = peerManifest;
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		warn(`@endjinn/vite-plugin-publish-lib: failed to bundle peer "${peerName}": ${message}`);
	}
}
