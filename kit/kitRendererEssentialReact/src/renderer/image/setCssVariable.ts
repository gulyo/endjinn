/**
 * Sets a CSS custom property on the element, or removes it when the value is not set.
 * @param element
 * @param name
 * @param value
 */
export const setCssVariable = (element: HTMLElement, name: string, value?: string): void => {
	if (value) {
		element.style.setProperty(name, value);
		return;
	}
	element.style.removeProperty(name);
};
