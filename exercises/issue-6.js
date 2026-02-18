import render from "provider";
import Component from "./Component";

test("should do something", async () => {
	const utils = await render(<Component />);
	await expect(utils.findByRole("button", { name: "Hello!" })).click();
	await expect(utils.findByText("Hello world!")).toBeInTheDocument();
});
