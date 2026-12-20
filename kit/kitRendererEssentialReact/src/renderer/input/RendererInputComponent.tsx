import type { ChangeEvent } from "react";
import type { RendererInputProps } from "./RendererInputProps";
import type { EnDjinnComponent } from "../../interface";
import { INPUT_DEFAULT_TYPE, INPUT_TYPES_BOOLEAN } from "./input.constant";
import { readInputValue } from "./readInputValue";
import styles from "./RendererInputComponent.module.css";

/**
 * Displays a `ModuleInput` as an HTML `input` element with an optional `label`. A controlled component: the value
 * comes from the Module (`primitive`), every change is reported through `changeValue`.
 *
 * The gaps of the payload are filled with defaults: `type` is `"text"`, `id` is the `pUid` of the Renderer (so the
 * `label` is always bound to its input), `name` defaults to the same `pUid`, and `null` / `undefined` values show as an
 * empty field. Checkboxes use `checked` instead of `value` and place the label after the box.
 */
export const RendererInputComponent: EnDjinnComponent<RendererInputProps> = ({
	input: { label, primitive, type = INPUT_DEFAULT_TYPE, name, ...attributes },
	changeValue,
	renderer,
}) => {
	const isBoolean = INPUT_TYPES_BOOLEAN.includes(type);
	const valueProps = isBoolean
		? { checked: primitive === true }
		: { value: primitive === null || primitive === undefined ? "" : String(primitive) };

	const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
		changeValue?.(readInputValue(event.currentTarget, type));
	};

	return (
		<div className={`${styles["input"]} ${isBoolean ? styles["boolean"] : ""}`}>
			<input
				{...attributes}
				{...valueProps}
				id={renderer.pUid}
				name={name ?? renderer.pUid}
				type={type}
				onChange={handleChange}
			/>
			{label ? <label htmlFor={renderer.pUid}>{label}</label> : null}
		</div>
	);
};
