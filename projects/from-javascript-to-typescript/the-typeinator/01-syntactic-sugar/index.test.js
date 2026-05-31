import { describe, expect, it, jest } from "@jest/globals";

import * as index from "./index";
import * as solution from "./solution";

const { announceMachines } = process.env.TEST_SOLUTIONS ? solution : index;

describe("announceMachines", () => {
	it("returns 0 and does not call announce when no machines are passed", () => {
		const announce = jest.fn();

		const result = announceMachines(announce);

		expect(result).toBe(0);
		expect(announce).not.toHaveBeenCalled();
	});

	it("announces the label and returns 1 when one machine with a label is passed", () => {
		const announce = jest.fn();

		const result = announceMachines(announce, { label: "My Machine" });

		expect(result).toBe(1);
		expect(announce).toHaveBeenCalledTimes(1);
		expect(announce).toHaveBeenCalledWith("My Machine");
	});

	it("announces make and model and returns 0 when one machine with only make and model is passed", () => {
		const announce = jest.fn();

		const result = announceMachines(announce, {
			make: "Dell",
			model: "XPS 13",
		});

		expect(result).toBe(0);
		expect(announce).toHaveBeenCalledTimes(1);
		expect(announce).toHaveBeenCalledWith("Make: Dell; Model: XPS 13");
	});

	it("announces correctly and returns the correct count when multiple machines are passed", () => {
		const announce = jest.fn();

		const result = announceMachines(
			announce,
			{ label: "Printer" },
			{ make: "Apple", model: "MacBook Pro" },
			{ label: "Server" },
			{ make: "Tesla", model: "Model 3" },
		);

		expect(result).toBe(2);
		expect(announce).toHaveBeenCalledTimes(4);
		expect(announce).toHaveBeenNthCalledWith(1, "Printer");
		expect(announce).toHaveBeenNthCalledWith(
			2,
			"Make: Apple; Model: MacBook Pro",
		);
		expect(announce).toHaveBeenNthCalledWith(3, "Server");
		expect(announce).toHaveBeenNthCalledWith(4, "Make: Tesla; Model: Model 3");
	});
});
