const express = require("express");
const cors = require("cors");

const transactionsLib = require("./lib");

const app = express();
const port = 3000;

// Adds headers: Access-Control-Allow-Origin: *
app.use(cors());
app.use(express.json());

app.get("/transactions", (req, res) => {
	res.json(transactionsLib.getTransactions());
});

// TODO: validate body
app.post("/transactions", async (req, res) => {
	await new Promise((res) => setTimeout(res, 3000));

	// assumes transaction is the whole body
	// e.g. { description, amount }
	const transaction = req.body;

	const amount = Number(transaction.amount);
	const description = transaction.description ?? "";

	if (!Number.isNaN(amount) && !!description && description.length > 0) {
		transactionsLib.saveTransaction(transaction);
		res.send();
	} else {
		res.status(400);
	}
});

app.listen(port, () => {
	console.log(`Example app listening on port ${port}`);
});
