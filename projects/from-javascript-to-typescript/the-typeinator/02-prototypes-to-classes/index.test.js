import {
	describe,
	expect,
	it,
	jest,
	beforeEach,
	afterEach,
} from "@jest/globals";

import * as index from "./index";
import * as solution from "./solution";

const { Robot, Humanoid } = process.env.TEST_SOLUTIONS ? solution : index;

describe("Robot", () => {
	let consoleLogSpy;

	beforeEach(() => {
		consoleLogSpy = jest.spyOn(console, "log").mockImplementation(() => {});
	});

	afterEach(() => {
		consoleLogSpy.mockRestore();
	});

	it("initializes properties correctly", () => {
		const robot = new Robot("Robo", ["laser", "flight"]);
		expect(robot.name).toBe("Robo");
		expect(robot.abilities).toEqual(["laser", "flight"]);
		expect(robot.power).toBe(100);
	});

	describe("announce", () => {
		it("logs robot details and abilities", () => {
			const robot = new Robot("Robo", ["laser", "flight"]);
			robot.announce();

			expect(consoleLogSpy).toHaveBeenCalledTimes(3);
			expect(consoleLogSpy).toHaveBeenNthCalledWith(1, "Greetings. I am Robo.");
			expect(consoleLogSpy).toHaveBeenNthCalledWith(2, "I am able to laser.");
			expect(consoleLogSpy).toHaveBeenNthCalledWith(3, "I am able to flight.");
		});
	});

	describe("charge", () => {
		it("does not charge if power is already 100", () => {
			const robot = new Robot("Robo", []);
			robot.charge(10);

			expect(robot.power).toBe(100);
			expect(consoleLogSpy).toHaveBeenCalledTimes(1);
			expect(consoleLogSpy).toHaveBeenCalledWith(
				"I am at optimal operational capacity.",
			);
		});

		it("charges power up to but not exceeding 100", () => {
			const robot = new Robot("Robo", []);
			robot.power = 80;
			robot.charge(30);

			expect(robot.power).toBe(100);
			expect(consoleLogSpy).toHaveBeenCalledTimes(2);
			expect(consoleLogSpy).toHaveBeenNthCalledWith(
				1,
				"Recharged power supplies to 100.",
			);
			expect(consoleLogSpy).toHaveBeenNthCalledWith(
				2,
				"I am at optimal operational capacity.",
			);
		});

		it("charges power partially if it doesn't reach 100", () => {
			const robot = new Robot("Robo", []);
			robot.power = 50;
			robot.charge(30);

			expect(robot.power).toBe(80);
			expect(consoleLogSpy).toHaveBeenCalledTimes(1);
			expect(consoleLogSpy).toHaveBeenCalledWith(
				"Recharged power supplies to 80.",
			);
		});
	});

	describe("move", () => {
		it("does not move if power is less than distance", () => {
			const robot = new Robot("Robo", []);
			robot.power = 10;
			robot.move(20);

			expect(robot.power).toBe(10);
			expect(consoleLogSpy).toHaveBeenCalledTimes(1);
			expect(consoleLogSpy).toHaveBeenCalledWith(
				"I do not have enough power to move 20 units.",
			);
		});

		it("moves and consumes power if power is sufficient", () => {
			const robot = new Robot("Robo", []);
			robot.power = 50;
			robot.move(20);

			expect(robot.power).toBe(30);
			expect(consoleLogSpy).toHaveBeenCalledTimes(1);
			expect(consoleLogSpy).toHaveBeenCalledWith("Moving 20 units.");
		});
	});
});

describe("Humanoid", () => {
	let consoleLogSpy;

	beforeEach(() => {
		consoleLogSpy = jest.spyOn(console, "log").mockImplementation(() => {});
	});

	afterEach(() => {
		consoleLogSpy.mockRestore();
	});

	it("initializes properties correctly and inherits from Robot", () => {
		const humanoid = new Humanoid("Manny", ["walk", "talk"], "Aha!");
		expect(humanoid).toBeInstanceOf(Robot);
		expect(humanoid.name).toBe("Manny");
		expect(humanoid.abilities).toEqual(["walk", "talk"]);
		expect(humanoid.power).toBe(100);
		expect(humanoid.catchphrase).toBe("Aha!");
	});

	describe("announce", () => {
		it("logs humanoid details, abilities, and catchphrase", () => {
			const humanoid = new Humanoid("Manny", ["walk"], "Aha!");
			humanoid.announce();

			expect(consoleLogSpy).toHaveBeenCalledTimes(3);
			expect(consoleLogSpy).toHaveBeenNthCalledWith(
				1,
				"Greetings. I am Manny.",
			);
			expect(consoleLogSpy).toHaveBeenNthCalledWith(2, "I am able to walk.");
			expect(consoleLogSpy).toHaveBeenNthCalledWith(3, " > Aha! <");
		});
	});
});
