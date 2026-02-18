const transactions = [];

const getTransactions = () => transactions;

const saveTransaction = ({ amount, description }) =>
	transactions.push({ amount, description });

module.exports = {
	getTransactions,
	saveTransaction,
};
