import type { TreeNodeDto } from "@endjinn/interface";
import type { ReactElement } from "react";
import styles from "./NodeDetails.module.css";
import { TEXT_ALIAS_MAP, TEXT_DTO, TEXT_NO_SELECTION } from "./presentation.constant";

/**
 * The details of the selected structure node: its address, its alias map (Watchers) and its whole DTO.
 * @param props.dto The DTO of the selected node; `undefined` when nothing is selected.
 */
export function NodeDetails({ dto }: { dto?: TreeNodeDto }): ReactElement {
	if (!dto) {
		return <aside className={styles["details"]}>{TEXT_NO_SELECTION}</aside>;
	}
	const { aliasMap, providerName } = dto as { aliasMap?: Record<string, string[]>; providerName?: string };
	const fields: [string, string | undefined][] = [
		["path", dto.path.join(" / ")],
		["providerName", providerName],
		["key", dto.key],
		["domain", dto.domain],
	];
	return (
		<aside className={styles["details"]}>
			<dl className={styles["fields"]}>
				{fields
					.filter(([, value]) => value !== undefined)
					.map(([name, value]) => (
						<div key={name}>
							<dt>{name}</dt>
							<dd>{value}</dd>
						</div>
					))}
			</dl>
			{aliasMap && (
				<>
					<h3 className={styles["title"]}>{TEXT_ALIAS_MAP}</h3>
					<dl className={styles["fields"]}>
						{Object.entries(aliasMap).map(([alias, path]) => (
							<div key={alias}>
								<dt>{alias}</dt>
								<dd>{path.join(" / ")}</dd>
							</div>
						))}
					</dl>
				</>
			)}
			<h3 className={styles["title"]}>{TEXT_DTO}</h3>
			<pre className={styles["json"]}>{JSON.stringify(dto, null, "\t")}</pre>
		</aside>
	);
}
