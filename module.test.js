import mut from "./module.js"; // MUT = Module Under Test

test("Testing sum -- success", () => {
  const expected = 30;
  const got = mut.sum(12, 18);
  expect(got).toBe(expected);
});

test("Testing div general big -- success", () => {
  const expected = 10;
  const got = mut.div(100, 10);
  expect(got).toBe(expected);
});

test("Testing div by 0 -- should handle error", () => {
  const expected = "Cannot divide by zero";
  expect(() => mut.div(10, 0)).toThrow(expected);
});

test("Testing div general small -- success", () => {
  const expected = 0.5;
  const got = mut.div(5, 10);
  expect(got).toBe(expected);
});

test("Testing containsNumber at 0th -- success", () => {
  const expected = true;
  const got = mut.containsNumbers("1twothree");
  expect(got).toBe(expected);
});

test("Testing containsNumber at nth -- success", () => {
  const expected = true;
  const got = mut.containsNumbers("onetwo3");
  expect(got).toBe(expected);
});

test("Testing containsNumber none -- failure", () => {
  const expected = false;
  const got = mut.containsNumbers("onetwothree");
  expect(got).toBe(expected);
});

test("Testing containsNumber number -- failure", () => {
  const expected = "Input should be a string";
  expect(() => mut.containsNumbers(1).toThrow(expected));
});

test("Testing containsNumber multiple -- success", () => {
  const expected = true;
  const got = mut.containsNumbers("1two3");
  expect(got).toBe(expected);
});

test("Testing containsNumber char -- failure", () => {
  const expected = false;
  const got = mut.containsNumbers("a");
  expect(got).toBe(expected);
});

test("Testing containsNumber digit -- success", () => {
  const expected = true;
  const got = mut.containsNumbers("1");
  expect(got).toBe(expected);
});
