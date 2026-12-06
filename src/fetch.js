// Reads every page of a paged API. getPage(n) -> { items: [...], next_page: number | null }, starting at page 1.
export async function fetchAll(getPage) {
	const items = [];
	let page = 1;
	while (page !== null) {
		const res = await getPage(page);
		items.push(...res.items);
		page = res.next_page;
	}
	return items;
}
