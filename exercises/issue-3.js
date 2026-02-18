module.exports = async (req, res) => {
	try {
		// assuming `createNewUser()` function does exist
		const id = await createNewUser();
		return res.json({ id });
	} catch (err) {
		// handle error
	}
};
