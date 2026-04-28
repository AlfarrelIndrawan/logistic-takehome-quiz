const service = require("../services/soal3.service");

exports.calculateTop = async (request, reply) => {
  try {
    const {
      baselineTop,
      podLateDays,
      epodLateDays,
    } = request.body;

    if (
      baselineTop === undefined ||
      podLateDays === undefined ||
      epodLateDays === undefined
    ) {
      return reply.status(400).send({
        message:
          "baselineTop, podLateDays, and epodLateDays are required",
      });
    }

    const result = service.calculateTopResult(
      Number(baselineTop),
      Number(podLateDays),
      Number(epodLateDays)
    );

    return reply.send({
      message: "success",
      data: {
        baselineTop: Number(baselineTop),
        podLateDays: Number(podLateDays),
        epodLateDays: Number(epodLateDays),
        finalTopResult: result,
      },
    });
  } catch (error) {
    return reply.status(500).send({
      message: error.message,
    });
  }
};