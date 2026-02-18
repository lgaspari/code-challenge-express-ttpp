// middleware
module.exports = (req, res, next) => {
	console.log("HTTP method", req.method);
	console.log("HTTP url", req.url);
	return next();
};
