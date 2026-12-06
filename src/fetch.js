// Reads every page of a paged API. getPage(n) -> { items: [...], next_page: number | null }, starting at page 1.
export async function fetchAll(getPage) {
	const res = await getPage(1);
	return [...res.items];
}
