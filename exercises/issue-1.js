function groupBy(items, getKey) {
	return items.reduce((result, item) => {
		const key = getKey(item);

		result.set(key, [...(result.get(key) ?? []), item]);

		return result;
	}, new Map());
}

const result = groupBy(
	[
		{
			id: 1,
			name: "Alice Johnson",
			email: "alice.johnson@example.com",
			role: "admin",
		},
		{
			id: 2,
			name: "Michael Smith",
			email: "michael.smith@example.com",
			role: "user",
		},
		{
			id: 3,
			name: "Emma Williams",
			email: "emma.williams@example.com",
			role: "manager",
		},
		{
			id: 4,
			name: "Daniel Brown",
			email: "daniel.brown@example.com",
			role: "user",
		},
		{
			id: 5,
			name: "Sophia Davis",
			email: "sophia.davis@example.com",
			role: "admin",
		},
		{
			id: 6,
			name: "James Wilson",
			email: "james.wilson@example.com",
			role: "manager",
		},
	],
	(u) => u.role,
);
