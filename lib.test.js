const { getTransactions, saveTransaction } = require("./lib");

describe("transactions lib", () => {
	test("should return empty transactions at first", () => {
		expect(getTransactions()).toEqual([]);
	});

	test("should return transactions after saving one", () => {
		const transaction = { amount: 1, description: "Hello" };
		expect(getTransactions()).toEqual([]);
		saveTransaction(transaction);
		expect(getTransactions()).toEqual([transaction]);
	});
});
