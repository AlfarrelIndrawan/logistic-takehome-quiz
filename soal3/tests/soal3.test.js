const buildApp = require("../../main/app");

describe("Soal 3 - TOP Calculation API", () => {
  let app;

  beforeAll(async () => {
    app = buildApp();
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  const testCases = [
    {
      case: 1,
      payload: {
        baselineTop: 7,
        podLateDays: 5,
        epodLateDays: 3,
      },
      expected: 15,
      notes: "Basic calculation: 7 + 5 + 3 = 15",
    },
    {
      case: 2,
      payload: {
        baselineTop: 10,
        podLateDays: 35,
        epodLateDays: 25,
      },
      expected: 45,
      notes: "POD capped at 30, final capped at 45",
    },
    {
      case: 3,
      payload: {
        baselineTop: 20,
        podLateDays: 30,
        epodLateDays: 30,
      },
      expected: 45,
      notes: "Both delays max, total exceeds 45",
    },
    {
      case: 4,
      payload: {
        baselineTop: 14,
        podLateDays: 0,
        epodLateDays: 0,
      },
      expected: 14,
      notes: "No penalty, baseline only",
    },
    {
      case: 5,
      payload: {
        baselineTop: 5,
        podLateDays: -2,
        epodLateDays: 0,
      },
      expected: 5,
      notes: "Negative POD treated as 0",
    },
    {
      case: 6,
      payload: {
        baselineTop: 15,
        podLateDays: 20,
        epodLateDays: 15,
      },
      expected: 45,
      notes: "Total exceeds max cap",
    },
    {
      case: 7,
      payload: {
        baselineTop: 10,
        podLateDays: 30,
        epodLateDays: 0,
      },
      expected: 40,
      notes: "POD max, ePOD zero, total under 45",
    },
    {
      case: 8,
      payload: {
        baselineTop: 45,
        podLateDays: 0,
        epodLateDays: 0,
      },
      expected: 45,
      notes: "Baseline at max, no penalty",
    },
  ];

  testCases.forEach((testCase) => {
    it(`should pass test case ${testCase.case} - ${testCase.notes}`, async () => {
      const response = await app.inject({
        method: "POST",
        url: "/api/soal3/calculate-top",
        payload: testCase.payload,
      });

      expect(response.statusCode).toBe(200);

      const body = JSON.parse(response.payload);

      expect(body.message).toBe("success");
      expect(body.data.finalTopResult).toBe(
        testCase.expected
      );
    });
  });

  it("should return 400 if required fields are missing", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/soal3/calculate-top",
      payload: {},
    });

    expect(response.statusCode).toBe(400);

    const body = JSON.parse(response.payload);

    expect(body.message).toBe(
      "baselineTop, podLateDays, and epodLateDays are required"
    );
  });
});